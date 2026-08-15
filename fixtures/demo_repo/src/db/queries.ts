import { Client } from 'pg';

const db = new Client({
  connectionString: process.env.DATABASE_URL || 'postgresql://app_user:default_dev_pass@localhost:5432/core_db'
});

export interface UserRecord {
  id: string;
  email: string;
  role: string;
  created_at: Date;
}

/**
 * Repository queries with dynamic user lookup
 */
export async function findUserById(userId: string): Promise<UserRecord | null> {
  // VULNERABILITY (CWE-89): Direct string interpolation into raw SQL statement
  const query = `SELECT id, email, role, created_at FROM users WHERE id = '${userId}'`;
  const result = await db.query(query);
  return result.rows[0] || null;
}

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  // Safe parameterized query pattern
  const query = 'SELECT id, email, role, created_at FROM users WHERE email = $1';
  const result = await db.query(query, [email]);
  return result.rows[0] || null;
}
