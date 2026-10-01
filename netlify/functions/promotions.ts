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

    const status = targetYearLevel === 'Alumni' ? 'Graduated' : 'Active';

    for (const cadetId of cadetIds) {
      // Record historical enrollment before updating cadet current year
      if (academicSessionId) {
        await queryDb(
          `INSERT INTO cadet_enrollments (cadet_id, academic_session_id, year_level, status)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (cadet_id, academic_session_id) DO UPDATE SET year_level = EXCLUDED.year_level`,
          [cadetId, academicSessionId, targetYearLevel, status]
        );
      }

      // Update cadet master record
      await queryDb(
        `UPDATE cadets SET current_year_level = $1, status = $2, updated_at = CURRENT_TIMESTAMP WHERE id = $3`,
        [targetYearLevel, status, cadetId]
      );
    }

    // System audit log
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
