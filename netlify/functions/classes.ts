import { Handler } from '@netlify/functions';
import { queryDb } from './_lib/db';
import { extractAuthUser } from './_lib/auth';
import { assertPermission } from './_lib/permissions';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';
import { validateRequiredFields } from './_lib/validation';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  const authUser = extractAuthUser(event.headers);

  try {
    // GET /api/classes
    if (event.httpMethod === 'GET') {
      const rows = await queryDb('SELECT * FROM classes ORDER BY class_date DESC, start_time DESC');
      return successResponse(rows);
    }

    // POST /api/classes (Instructor or Admin required)
    if (event.httpMethod === 'POST') {
      assertPermission(authUser, 'INSTRUCTOR');
      const body = JSON.parse(event.body || '{}');
      const err = validateRequiredFields(body, ['yearLevel', 'trainingType', 'topic', 'instructorName', 'classDate']);
      if (err) return errorResponse(err, 400);

      const qrCode = `QR-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
      const qrExpiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

      const sql = `
        INSERT INTO classes (
          academic_session_id, year_level, training_type, topic, instructor_name, location,
          class_date, start_time, duration_hours, qr_session_code, qr_expires_at, created_by
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        RETURNING *
      `;
      const params = [
        body.academicSessionId || null,
        body.yearLevel,
        body.trainingType,
        body.topic,
        body.instructorName,
        body.location || 'Parade Ground',
        body.classDate,
        body.startTime || '07:00',
        body.durationHours || 2.0,
        qrCode,
        qrExpiresAt,
        authUser?.userId || null
      ];

      const rows = await queryDb(sql, params);
      return successResponse(rows[0], 201);
    }

    return errorResponse('Method Not Allowed', 405);
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Failed to execute class session operation.', 500);
  }
};
