import pool from '../config/db.js'

export async function createNoticesTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS notices (
      id SERIAL PRIMARY KEY,
      title VARCHAR(140) NOT NULL,
      message TEXT NOT NULL,
      kind VARCHAR(20) NOT NULL DEFAULT 'info' CHECK (kind IN ('info', 'warning', 'urgent')),
      created_by INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `)
}

export async function listNotices() {
  const result = await pool.query('SELECT id, title, message, kind, created_by, created_at, updated_at FROM notices ORDER BY created_at DESC')
  return result.rows
}

export async function insertNotice({ title, message, kind, createdBy }) {
  const result = await pool.query(
    'INSERT INTO notices (title, message, kind, created_by) VALUES ($1, $2, $3, $4) RETURNING id, title, message, kind, created_by, created_at, updated_at',
    [title, message, kind, createdBy],
  )
  return result.rows[0]
}

export async function editNotice(id, { title, message, kind }) {
  const result = await pool.query(
    'UPDATE notices SET title = COALESCE($2, title), message = COALESCE($3, message), kind = COALESCE($4, kind), updated_at = NOW() WHERE id = $1 RETURNING id, title, message, kind, created_by, created_at, updated_at',
    [id, title, message, kind],
  )
  return result.rows[0]
}

export async function removeNotice(id) {
  const result = await pool.query('DELETE FROM notices WHERE id = $1 RETURNING id', [id])
  return result.rows[0]
}
