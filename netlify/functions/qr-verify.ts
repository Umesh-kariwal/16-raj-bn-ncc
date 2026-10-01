import { Handler } from '@netlify/functions';
import { queryDb } from './_lib/db';
import { extractAuthUser } from './_lib/auth';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';
import { validateRequiredFields } from './_lib/validation';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  if (event.httpMethod !== 'POST') return errorResponse('Method Not Allowed', 405);

  const authUser = extractAuthUser(event.headers);
  if (!authUser || !authUser.cadetId) {
    return errorResponse('Cadet authentication required to submit QR attendance.', 401);
  }

  try {
    const body = JSON.parse(event.body || '{}');
    const err = validateRequiredFields(body, ['classId', 'qrSessionCode']);
    if (err) return errorResponse(err, 400);

    const { classId, qrSessionCode } = body;

    // Verify session existence in database (Explicit columns)
    const classRows = await queryDb(
      'SELECT id, topic, year_level, qr_session_code, qr_expires_at FROM classes WHERE id = $1 LIMIT 1', 
      [classId]
    );
    if (classRows.length === 0) {
      return errorResponse('Invalid or non-existent class session.', 404);
    }

    const cls = classRows[0];

    // Verify QR session code match
    if (cls.qr_session_code !== qrSessionCode) {
      return errorResponse('Invalid QR session token.', 403);
    }

    // Verify Expiration
    if (cls.qr_expires_at && new Date(cls.qr_expires_at) < new Date()) {
      return errorResponse('QR attendance session code has expired. Ask instructor for a new code.', 410);
    }

    // Verify Cadet Year Level match (Explicit columns)
    const cadetRows = await queryDb(
      'SELECT id, full_name, current_year_level FROM cadets WHERE id = $1 LIMIT 1', 
      [authUser.cadetId]
    );
    if (cadetRows.length === 0) {
      return errorResponse('Cadet profile not found.', 404);
    }

    const cadet = cadetRows[0];
    if (cadet.current_year_level !== cls.year_level) {
      return errorResponse(`Cadet year (${cadet.current_year_level}) does not match class year level (${cls.year_level}).`, 403);
    }

    // Duplicate Prevention
    const existingAttendance = await queryDb(
      'SELECT id, status FROM attendance_records WHERE class_id = $1 AND cadet_id = $2 LIMIT 1',
      [classId, cadet.id]
    );

    if (existingAttendance.length > 0) {
      return successResponse({
        alreadyMarked: true,
        message: 'Attendance already recorded for this session.',
        status: existingAttendance[0].status
      });
    }

    // Insert PRESENT attendance record
    await queryDb(
      `INSERT INTO attendance_records (class_id, cadet_id, status, marked_at, sync_status)
       VALUES ($1, $2, 'PRESENT', CURRENT_TIMESTAMP, 'SYNCED')`,
      [classId, cadet.id]
    );

    // Update class totals
    await queryDb('UPDATE classes SET present_count = present_count + 1 WHERE id = $1', [classId]);

    return successResponse({
      message: 'QR Attendance verified and marked PRESENT successfully.',
      cadetName: cadet.full_name,
      classTopic: cls.topic
    });
  } catch (error: any) {
    return errorResponse('QR verification process failed.', 500);
  }
};
