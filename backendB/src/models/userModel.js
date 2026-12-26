import pool from "../config/db.js";
export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'consumer',
profile_picture TEXT,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
  await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_picture TEXT`);
  // Add constraint if it doesn't exist or if it allows old roles
  try {
    await pool.query(`
    ALTER TABLE users DROP CONSTRAINT IF EXISTS users_role_check
  `);
  } catch (e) {
    // Constraint might not exist
  }
  await pool.query(`
    ALTER TABLE users ADD CONSTRAINT users_role_check
    CHECK (role IN ('admin', 'farmer', 'consumer'))
  `);
  // Set default role to consumer
  await pool.query(`
    ALTER TABLE users ALTER COLUMN role SET DEFAULT 'consumer'
  `);
}

const PUBLIC_COLUMNS = "id, name, email, role, profile_picture, created_at";
export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}
export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}
export async function createUser(name, email, passwordHash, role = 'consumer', profilePicture = null) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, profile_picture)
VALUES ($1, $2, $3, $4, $5)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, role, profilePicture],
  );
  return result.rows[0];
}

export async function updateProfilePicture(id, profilePicture) {
  const result = await pool.query(
    `UPDATE users SET profile_picture = $2 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
    [id, profilePicture],
  );
  return result.rows[0];
}

export async function ensureAdminUser(name, email, passwordHash) {
  const existing = await findByEmail(email);
  if (existing && existing.role !== 'admin') {
    throw new Error(`ADMIN_EMAIL ${email} is already assigned to a non-admin account`);
  }
  if (existing) {
    const result = await pool.query(
      `UPDATE users SET name = $2, password_hash = $3 WHERE id = $1 RETURNING ${PUBLIC_COLUMNS}`,
      [existing.id, name, passwordHash],
    );
    return result.rows[0];
  }
  return createUser(name, email, passwordHash, 'admin');
}
