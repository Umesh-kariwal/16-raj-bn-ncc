import { Handler } from '@netlify/functions';
import { extractAuthUser } from './_lib/auth';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  if (event.httpMethod !== 'GET') return errorResponse('Method Not Allowed', 405);

  const authUser = extractAuthUser(event.headers);
  if (!authUser) {
    return errorResponse('Unauthorized or expired session token.', 401);
  }

  return successResponse({ user: authUser });
};
