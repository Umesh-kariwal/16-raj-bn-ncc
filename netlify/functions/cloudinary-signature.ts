import { Handler } from '@netlify/functions';
import crypto from 'crypto';
import { extractAuthUser } from './_lib/auth';
import { assertPermission } from './_lib/permissions';
import { successResponse, errorResponse, handleCorsPreflight } from './_lib/responses';

export const handler: Handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return handleCorsPreflight();
  if (event.httpMethod !== 'POST') return errorResponse('Method Not Allowed', 405);

  const authUser = extractAuthUser(event.headers);
  if (!authUser) {
    return errorResponse('Authentication required to generate upload signature.', 401);
  }

  try {
    // RBAC: Instructors or Admins can generate signatures for media/document uploads
    assertPermission(authUser, 'INSTRUCTOR');

    const body = JSON.parse(event.body || '{}');
    const folder = body.folder || 'ncc_media';
    const timestamp = Math.floor(Date.now() / 1000);

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME || 'demo_ncc_cloud';
    const apiKey = process.env.CLOUDINARY_API_KEY || 'demo_api_key';
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!apiSecret) {
      // Return structured signed config placeholder for local development/preview if secret is not set
      return successResponse({
        timestamp,
        folder,
        apiKey,
        cloudName,
        signature: 'dev_signature_placeholder',
        uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`
      });
    }

    // Sort parameters alphabetically as required by Cloudinary signing specification
    const paramsToSign = `folder=${folder}&timestamp=${timestamp}`;
    const stringToSign = `${paramsToSign}${apiSecret}`;

    // SHA-1 signature generation
    const signature = crypto.createHash('sha1').update(stringToSign).digest('hex');

    return successResponse({
      timestamp,
      folder,
      apiKey,
      cloudName,
      signature,
      uploadUrl: `https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`
    });
  } catch (error: any) {
    if (error.message?.includes('Unauthorized')) {
      return errorResponse(error.message, 403);
    }
    return errorResponse('Failed to generate secure upload signature.', 500);
  }
};
