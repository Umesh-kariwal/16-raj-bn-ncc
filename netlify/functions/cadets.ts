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
      const pageStr = event.queryStringParameters?.page;
      const limitStr = event.queryStringParameters?.limit;

      // Pagination bounds: default 25, max 100
      const page = Math.max(1, parseInt(pageStr || '1', 10) || 1);
      const limit = Math.min(100, Math.max(1, parseInt(limitStr || '25', 10) || 25));
      const offset = (page - 1) * limit;

      // RBAC: Privileged users (INSTRUCTOR/ADMIN) get contact & blood group; public gets redacted public directory fields only
      const isPrivileged = authUser && (authUser.role === 'INSTRUCTOR' || authUser.role === 'ADMIN');
      
      const selectColumns = isPrivileged
        ? 'id, full_name, regimental_no, rank, company, blood_group, joining_year, current_year_level, status, contact_no, email, created_at, updated_at'
        : 'id, full_name, regimental_no, rank, company, current_year_level, joining_year, status';

      let whereClause = ' WHERE 1=1';
      const params: any[] = [];

      if (yearLevel && yearLevel !== 'ALL') {
        params.push(yearLevel);
        whereClause += ` AND current_year_level = $${params.length}`;
      }

      if (search) {
        params.push(`%${search.trim()}%`);
        whereClause += ` AND (full_name ILIKE $${params.length} OR regimental_no ILIKE $${params.length})`;
      }

      // 1. Count query for total matching records
      const countSql = `SELECT COUNT(*)::int as total FROM cadets${whereClause}`;
      const countRes = await queryDb(countSql, params);
      const total = countRes[0]?.total || 0;

      // 2. Paginated data query
      const dataSql = `
        SELECT ${selectColumns} 
        FROM cadets${whereClause}
        ORDER BY current_year_level ASC, full_name ASC
        LIMIT $${params.length + 1} OFFSET $${params.length + 2}
      `;
      const queryParams = [...params, limit, offset];
      const rows = await queryDb(dataSql, queryParams);

      return successResponse({
        cadets: rows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit) || 1
        }
      });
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
        RETURNING id, full_name, regimental_no, rank, company, blood_group, joining_year, current_year_level, status, contact_no, email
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
