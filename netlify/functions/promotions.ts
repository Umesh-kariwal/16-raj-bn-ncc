import { Handler } from '@netlify/functions';
import { queryDb } from './_lib/db';
import { extractAuthUser } from './_lib/auth';
import { assertPermission } from './_lib/permissions';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';
import { validateRequiredFields } from './_lib/validation';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  if (event.httpMethod !== 'POST') return errorResponse('Method Not Allowed', 405);

  const authUser = extractAuthUser(event.headers);

  try {
    assertPermission(authUser, 'ADMIN');
    const body = JSON.parse(event.body || '{}');
    const err = validateRequiredFields(body, ['cadetIds', 'targetYearLevel']);
    if (err) return errorResponse(err, 400);

    const { cadetIds, targetYearLevel, academicSessionId } = body;
    if (!Array.isArray(cadetIds) || cadetIds.length === 0) {
      return errorResponse('cadetIds must be a non-empty array.', 400);
    }

    const status = targetYearLevel === 'Alumni' ? 'Graduated' : 'Active';

    // 1. Batch enrollment records if academicSessionId provided
    if (academicSessionId) {
      const enrollmentValues: string[] = [];
      const enrollmentParams: any[] = [academicSessionId, targetYearLevel, status];

      cadetIds.forEach((cadetId) => {
        const cadetParamIdx = enrollmentParams.length + 1;
        enrollmentParams.push(cadetId);
        enrollmentValues.push(`($${cadetParamIdx}, $1, $2, $3)`);
      });

      const insertEnrollmentsSql = `
        INSERT INTO cadet_enrollments (cadet_id, academic_session_id, year_level, status)
        VALUES ${enrollmentValues.join(', ')}
        ON CONFLICT (cadet_id, academic_session_id) DO UPDATE SET year_level = EXCLUDED.year_level, status = EXCLUDED.status
      `;
      await queryDb(insertEnrollmentsSql, enrollmentParams);
    }

    // 2. Batch update cadet master records in 1 query using ANY($3)
    const updateCadetsSql = `
      UPDATE cadets 
      SET current_year_level = $1, status = $2, updated_at = CURRENT_TIMESTAMP 
      WHERE id = ANY($3::uuid[])
    `;
    await queryDb(updateCadetsSql, [targetYearLevel, status, cadetIds]);

    // 3. System audit log
    await queryDb(
      `INSERT INTO audit_logs (user_id, user_email, action, target_entity, target_id, details_json)
       VALUES ($1, $2, 'PROMOTE_CADETS', 'Cadet', $3, $4)`,
      [authUser?.userId || null, authUser?.email || 'Admin', targetYearLevel, JSON.stringify({ count: cadetIds.length, targetYearLevel })]
    );

    return successResponse({ message: `Promoted ${cadetIds.length} cadets to ${targetYearLevel} successfully.` });
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Cadet promotion execution failed.', 500);
  }
};
