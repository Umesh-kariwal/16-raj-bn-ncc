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
    // GET /api/media
    if (event.httpMethod === 'GET') {
      const albumId = event.queryStringParameters?.albumId;
      const pageStr = event.queryStringParameters?.page;
      const limitStr = event.queryStringParameters?.limit;

      // Pagination bounds: default 25, max 50
      const page = Math.max(1, parseInt(pageStr || '1', 10) || 1);
      const limit = Math.min(50, Math.max(1, parseInt(limitStr || '25', 10) || 25));
      const offset = (page - 1) * limit;

      let whereClause = ' WHERE is_public = true';
      const params: any[] = [];

      // Instructors/Admins can see non-public media
      if (authUser && (authUser.role === 'INSTRUCTOR' || authUser.role === 'ADMIN')) {
        whereClause = ' WHERE 1=1';
      }

      if (albumId) {
        params.push(albumId);
        whereClause += ` AND album_id = $${params.length}`;
      }

      // Count query
      const countRes = await queryDb(`SELECT COUNT(*)::int as total FROM media${whereClause}`, params);
      const total = countRes[0]?.total || 0;

      // Explicit column selection (Thumbnails prioritized for gallery grid)
      const dataSql = `
        SELECT id, album_id, title, media_type, url, thumbnail_url, caption, tags, is_public, photographer, uploaded_at
        FROM media${whereClause}
        ORDER BY uploaded_at DESC
        LIMIT $${params.length + 1} OFFSET $${params.length + 2}
      `;
      const queryParams = [...params, limit, offset];
      const rows = await queryDb(dataSql, queryParams);

      return successResponse({
        media: rows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit) || 1
        }
      });
    }

    // POST /api/media (Instructor or Admin required to record uploaded Cloudinary media metadata)
    if (event.httpMethod === 'POST') {
      assertPermission(authUser, 'INSTRUCTOR');
      const body = JSON.parse(event.body || '{}');
      const err = validateRequiredFields(body, ['url']);
      if (err) return errorResponse(err, 400);

      const sql = `
        INSERT INTO media (album_id, title, media_type, url, cloudinary_public_id, thumbnail_url, caption, tags, is_public, photographer)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING id, album_id, title, media_type, url, thumbnail_url, caption, tags, is_public, photographer, uploaded_at
      `;
      const params = [
        body.albumId || null,
        body.title || 'NCC Gallery Photo',
        body.mediaType || 'IMAGE',
        body.url,
        body.cloudinaryPublicId || null,
        body.thumbnailUrl || body.url,
        body.caption || null,
        body.tags || null,
        body.isPublic !== undefined ? body.isPublic : true,
        body.photographer || authUser?.name || 'NCC Media Team'
      ];

      const rows = await queryDb(sql, params);
      return successResponse(rows[0], 201);
    }

    return errorResponse('Method Not Allowed', 405);
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Failed to execute media operation.', 500);
  }
};
