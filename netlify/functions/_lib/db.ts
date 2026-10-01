import { Pool, neonConfig } from '@neondatabase/serverless';

// Server-side Neon PostgreSQL Connection Factory
// Ensures DATABASE_URL is accessed ONLY on Netlify Serverless Functions environment
let poolInstance: Pool | null = null;

export function getDbPool(): Pool {
  if (poolInstance) {
    return poolInstance;
  }

  const connectionString = process.env.DATABASE_URL || process.env.NEON_DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set in server environment variables.');
  }

  // Configure Neon serverless web-sockets / fetch adapter
  poolInstance = new Pool({ connectionString });
  return poolInstance;
}

export async function queryDb<T = any>(text: string, params: any[] = []): Promise<T[]> {
  const pool = getDbPool();
  const result = await pool.query(text, params);
  return result.rows;
}
