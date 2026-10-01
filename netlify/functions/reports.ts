import { Handler } from '@netlify/functions';
import { queryDb } from './_lib/db';
import { extractAuthUser } from './_lib/auth';
import { assertPermission } from './_lib/permissions';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  if (event.httpMethod !== 'GET') return errorResponse('Method Not Allowed', 405);

  const authUser = extractAuthUser(event.headers);

  try {
    assertPermission(authUser, 'CADET'); // Cadets and above can view attendance analytics

    // Aggregate overall attendance rate
    const overallStats = await queryDb(`
      SELECT 
        COUNT(*) filter (where status = 'PRESENT') as present_count,
        COUNT(*) filter (where status = 'ABSENT') as absent_count,
        COUNT(*) filter (where status = 'LEAVE') as leave_count,
        COUNT(*) as total_records
      FROM attendance_records
    `);

    // Year-wise attendance rate
    const yearStats = await queryDb(`
      SELECT 
        c.year_level,
        COUNT(a.id) filter (where a.status = 'PRESENT') as present_count,
        COUNT(a.id) as total_count,
        ROUND((COUNT(a.id) filter (where a.status = 'PRESENT')::decimal / NULLIF(COUNT(a.id), 0)) * 100, 2) as percentage
      FROM classes c
      LEFT JOIN attendance_records a ON c.id = a.class_id
      GROUP BY c.year_level
    `);

    // Low attendance cadets (< 75%)
    const lowAttendanceCadets = await queryDb(`
      SELECT 
        c.id, c.full_name, c.regimental_no, c.rank, c.current_year_level,
        COUNT(a.id) filter (where a.status = 'PRESENT') as present_count,
        COUNT(a.id) as total_classes,
        ROUND((COUNT(a.id) filter (where a.status = 'PRESENT')::decimal / NULLIF(COUNT(a.id), 0)) * 100, 2) as attendance_percentage
      FROM cadets c
      LEFT JOIN attendance_records a ON c.id = a.cadet_id
      WHERE c.status = 'Active'
      GROUP BY c.id, c.full_name, c.regimental_no, c.rank, c.current_year_level
      HAVING (COUNT(a.id) filter (where a.status = 'PRESENT')::decimal / NULLIF(COUNT(a.id), 0)) * 100 < 75.0
    `);

    return successResponse({
      overall: overallStats[0] || {},
      byYear: yearStats,
      lowAttendanceCadets
    });
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Failed to generate server-side attendance report.', 500);
  }
};
