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
    // GET /api/cadets
    if (event.httpMethod === 'GET') {
      const yearLevel = event.queryStringParameters?.yearLevel;
      const search = event.queryStringParameters?.search;

      let sql = 'SELECT * FROM cadets WHERE 1=1';
      const params: any[] = [];

      if (yearLevel && yearLevel !== 'ALL') {
        params.push(yearLevel);
        sql += ` AND current_year_level = $${params.length}`;
      }

      if (search) {
        params.push(`%${search}%`);
        sql += ` AND (full_name ILIKE $${params.length} OR regimental_no ILIKE $${params.length})`;
      }

      sql += ' ORDER BY current_year_level ASC, full_name ASC';

      const rows = await queryDb(sql, params);
      return successResponse(rows);
    }

    // POST /api/cadets (Admin only)
    if (event.httpMethod === 'POST') {
      assertPermission(authUser, 'ADMIN');
      const body = JSON.parse(event.body || '{}');
      const err = validateRequiredFields(body, ['fullName', 'regimentalNo', 'currentYearLevel']);
      if (err) return errorResponse(err, 400);

      const sql = `
        INSERT INTO cadets (full_name, regimental_no, rank, company, blood_group, joining_year, current_year_level, status, contact_no, email)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *
      `;
      const params = [
        body.fullName,
        body.regimentalNo,
        body.rank || 'Cadet',
        body.company || 'A Coy',
        body.bloodGroup || 'Unknown',
        body.joiningYear || new Date().getFullYear(),
        body.currentYearLevel,
        body.status || 'Active',
        body.contactNo || null,
        body.email || null
      ];

      const rows = await queryDb(sql, params);
      return successResponse(rows[0], 201);
    }

    return errorResponse('Method Not Allowed', 405);
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Failed to execute cadet operation.', 500);
  }
};
