import { Handler } from '@netlify/functions';
import { queryDb } from './_lib/db';
import { extractAuthUser } from './_lib/auth';
import { assertPermission } from './_lib/permissions';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';
import { validateRequiredFields, isValidAttendanceStatus } from './_lib/validation';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  const authUser = extractAuthUser(event.headers);

  try {
    // GET /api/attendance?classId=...
    if (event.httpMethod === 'GET') {
      const classId = event.queryStringParameters?.classId;
      if (!classId) return errorResponse('classId parameter is required.', 400);

      const rows = await queryDb(
        `SELECT a.id, a.class_id, a.cadet_id, a.status, a.marked_at, a.sync_status, 
                c.full_name, c.regimental_no, c.rank 
         FROM attendance_records a
         JOIN cadets c ON a.cadet_id = c.id
         WHERE a.class_id = $1
         ORDER BY c.full_name ASC
         LIMIT 500`,
        [classId]
      );
      return successResponse(rows);
    }

    // POST /api/attendance (Optimized Batch Roll Call Submission - 1 Single Batch Query)
    if (event.httpMethod === 'POST') {
      assertPermission(authUser, 'INSTRUCTOR');
      const body = JSON.parse(event.body || '{}');
      const err = validateRequiredFields(body, ['classId', 'records']);
      if (err) return errorResponse(err, 400);

      const { classId, records, clientOperationId } = body;
      if (!Array.isArray(records) || records.length === 0) {
        return errorResponse('records must be a non-empty array.', 400);
      }

      // Idempotency check if clientOperationId provided
      if (clientOperationId) {
        const existingOp = await queryDb(
          `SELECT id FROM audit_logs WHERE target_entity = 'AttendanceSubmission' AND target_id = $1 LIMIT 1`,
          [clientOperationId]
        );
        if (existingOp.length > 0) {
          return successResponse({ idempotencyReplayed: true, message: 'Operation already processed.' });
        }
      }

      // Filter valid records and calculate statistics
      const validRecords: { cadetId: string; status: string }[] = [];
      let present = 0;
      let absent = 0;
      let leave = 0;

      for (const rec of records) {
        if (!isValidAttendanceStatus(rec.status)) continue;
        validRecords.push(rec);

        if (rec.status === 'PRESENT') present++;
        if (rec.status === 'ABSENT') absent++;
        if (rec.status === 'LEAVE') leave++;
      }

      if (validRecords.length === 0) {
        return errorResponse('No valid attendance records provided.', 400);
      }

      // Single Batch Multi-Row UPSERT Query to eliminate N+1 database roundtrips
      const valueClauses: string[] = [];
      const queryParams: any[] = [classId];

      validRecords.forEach((rec, idx) => {
        const cadetParamIdx = queryParams.length + 1;
        const statusParamIdx = queryParams.length + 2;
        queryParams.push(rec.cadetId, rec.status);
        valueClauses.push(`($1, $${cadetParamIdx}, $${statusParamIdx}, CURRENT_TIMESTAMP, 'SYNCED')`);
      });

      const batchUpsertSql = `
        INSERT INTO attendance_records (class_id, cadet_id, status, marked_at, sync_status)
        VALUES ${valueClauses.join(', ')}
        ON CONFLICT (class_id, cadet_id) 
        DO UPDATE SET status = EXCLUDED.status, marked_at = CURRENT_TIMESTAMP, sync_status = 'SYNCED'
      `;

      await queryDb(batchUpsertSql, queryParams);

      // Update class summary counters in 1 query
      await queryDb(
        `UPDATE classes SET total_enrolled = $1, present_count = $2, absent_count = $3, leave_count = $4 WHERE id = $5`,
        [validRecords.length, present, absent, leave, classId]
      );

      // Record idempotency audit log
      if (clientOperationId) {
        await queryDb(
          `INSERT INTO audit_logs (user_id, user_email, action, target_entity, target_id, details_json)
           VALUES ($1, $2, 'SUBMIT_ATTENDANCE', 'AttendanceSubmission', $3, $4)`,
          [authUser?.userId || null, authUser?.email || 'ANO', clientOperationId, JSON.stringify({ classId, total: validRecords.length })]
        );
      }

      return successResponse({ message: 'Attendance recorded successfully.', present, absent, leave });
    }

    // PATCH /api/attendance (Audited edit)
    if (event.httpMethod === 'PATCH') {
      assertPermission(authUser, 'INSTRUCTOR');
      const body = JSON.parse(event.body || '{}');
      const err = validateRequiredFields(body, ['attendanceRecordId', 'newStatus', 'reason']);
      if (err) return errorResponse(err, 400);

      const { attendanceRecordId, newStatus, reason } = body;
      if (!isValidAttendanceStatus(newStatus)) {
        return errorResponse('Invalid attendance status.', 400);
      }

      const existing = await queryDb('SELECT id, class_id, cadet_id, status FROM attendance_records WHERE id = $1 LIMIT 1', [attendanceRecordId]);
      if (existing.length === 0) return errorResponse('Attendance record not found.', 404);

      const oldRec = existing[0];

      await queryDb(
        'UPDATE attendance_records SET status = $1, marked_at = CURRENT_TIMESTAMP WHERE id = $2',
        [newStatus, attendanceRecordId]
      );

      await queryDb(
        `INSERT INTO attendance_audit_logs (attendance_record_id, class_id, cadet_id, previous_status, new_status, edited_by_user_id, edited_by_name, reason)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          attendanceRecordId,
          oldRec.class_id,
          oldRec.cadet_id,
          oldRec.status,
          newStatus,
          authUser?.userId || null,
          authUser?.name || 'ANO Incharge',
          reason
        ]
      );

      return successResponse({ message: 'Audited attendance edit committed.' });
    }

    return errorResponse('Method Not Allowed', 405);
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Failed to execute attendance operation.', 500);
  }
};
