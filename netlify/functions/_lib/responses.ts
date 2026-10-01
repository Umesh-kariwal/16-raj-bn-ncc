export interface ApiResponse<T = any> {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
  'Content-Type': 'application/json'
};

export function successResponse<T>(data: T, statusCode: number = 200): ApiResponse {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify({ success: true, data })
  };
}

export function errorResponse(message: string, statusCode: number = 400, details?: any): ApiResponse {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify({ 
      success: false, 
      error: message,
      ...(details ? { details } : {})
    })
  };
}

export function handleCorsPreflight(): ApiResponse {
  return {
    statusCode: 204,
    headers: CORS_HEADERS,
    body: ''
  };
}
