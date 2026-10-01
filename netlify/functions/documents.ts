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
    // GET /api/documents
    if (event.httpMethod === 'GET') {
      const category = event.queryStringParameters?.category;
      const pageStr = event.queryStringParameters?.page;
      const limitStr = event.queryStringParameters?.limit;

      const page = Math.max(1, parseInt(pageStr || '1', 10) || 1);
      const limit = Math.min(50, Math.max(1, parseInt(limitStr || '25', 10) || 25));
      const offset = (page - 1) * limit;

      // Access control: Public users see access_role = 'PUBLIC'; Cadets see PUBLIC & CADET; Instructors/Admins see all
      let accessRoles = ["'PUBLIC'"];
      if (authUser) {
        if (authUser.role === 'CADET') accessRoles.push("'CADET'");
        if (authUser.role === 'INSTRUCTOR' || authUser.role === 'ADMIN') {
          accessRoles = ["'PUBLIC'", "'CADET'", "'INSTRUCTOR'", "'ADMIN'"];
        }
      }

      let whereClause = ` WHERE access_role IN (${accessRoles.join(',')})`;
      const params: any[] = [];

      if (category && category !== 'ALL') {
        params.push(category);
        whereClause += ` AND category = $${params.length}`;
      }

      // Count query
      const countRes = await queryDb(`SELECT COUNT(*)::int as total FROM documents${whereClause}`, params);
      const total = countRes[0]?.total || 0;

      // Metadata only - No binary file contents in PostgreSQL
      const dataSql = `
        SELECT id, title, category, document_url, file_size, access_role, uploaded_by, created_at
        FROM documents${whereClause}
        ORDER BY created_at DESC
        LIMIT $${params.length + 1} OFFSET $${params.length + 2}
      `;
      const queryParams = [...params, limit, offset];
      const rows = await queryDb(dataSql, queryParams);

      return successResponse({
        documents: rows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit) || 1
        }
      });
    }

    // POST /api/documents (Instructor/Admin document metadata upload)
    if (event.httpMethod === 'POST') {
      assertPermission(authUser, 'INSTRUCTOR');
      const body = JSON.parse(event.body || '{}');
      const err = validateRequiredFields(body, ['title', 'category', 'documentUrl']);
      if (err) return errorResponse(err, 400);

      const sql = `
        INSERT INTO documents (title, category, document_url, file_size, access_role, uploaded_by)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING id, title, category, document_url, file_size, access_role, uploaded_by, created_at
      `;
      const params = [
        body.title,
        body.category,
        body.documentUrl,
        body.fileSize || 'Unknown size',
        body.accessRole || 'PUBLIC',
        authUser?.name || 'ANO Office'
      ];

      const rows = await queryDb(sql, params);
      return successResponse(rows[0], 201);
    }

    return errorResponse('Method Not Allowed', 405);
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Failed to execute document operation.', 500);
  }
};
