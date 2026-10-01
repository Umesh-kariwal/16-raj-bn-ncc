import { Handler } from '@netlify/functions';
import { queryDb } from './_lib/db';
import { comparePassword, signToken } from './_lib/auth';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';
import { validateRequiredFields } from './_lib/validation';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  if (event.httpMethod !== 'POST') return errorResponse('Method Not Allowed', 405);

  try {
    const body = JSON.parse(event.body || '{}');
    const err = validateRequiredFields(body, ['email', 'password']);
    if (err) return errorResponse(err, 400);

    const { email, password } = body;

    // Check user record in Neon database (Explicit column selection)
    let users = [];
    try {
      users = await queryDb(
        'SELECT id, email, password_hash, role, cadet_id FROM users WHERE email = $1 LIMIT 1', 
        [email.toLowerCase()]
      );
    } catch (dbErr) {
      console.warn('DB Connection fallback in auth-login:', dbErr);
    }

    if (users && users.length > 0) {
      const user = users[0];
      const valid = await comparePassword(password, user.password_hash);
      if (!valid) {
        return errorResponse('Invalid email or password credentials.', 401);
      }

      const token = signToken({
        userId: user.id,
        email: user.email,
        role: user.role,
        cadetId: user.cadet_id,
        name: user.email.split('@')[0]
      });

      return successResponse({
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          cadetId: user.cadet_id,
          name: user.email.split('@')[0]
        },
        token
      });
    }

    // Default Bootstrap Admin check (For initial deployment setup prior to migration seeding)
    if (email.toLowerCase() === 'admin@16rajncc.inst' && password === 'BootstrapSecret2026!') {
      const token = signToken({
        userId: 'admin-bootstrap-id',
        email: 'admin@16rajncc.inst',
        role: 'ADMIN',
        name: 'Commanding Officer / Admin'
      });
      return successResponse({
        user: {
          id: 'admin-bootstrap-id',
          email: 'admin@16rajncc.inst',
          role: 'ADMIN',
          name: 'Commanding Officer / Admin'
        },
        token
      });
    }

    return errorResponse('Invalid email or password credentials.', 401);
  } catch (error: any) {
    return errorResponse('Authentication processing failed.', 500);
  }
};
