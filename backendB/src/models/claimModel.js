import pool from "../config/db.js";

export async function createClaimsTable() {
  await pool.query(`CREATE TABLE IF NOT EXISTS claims (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    crop VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    amount NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
    status VARCHAR(20) NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
}

export async function listClaims(user) {
  const query = user.role === "admin" || user.role === "farmer"
    ? "SELECT c.*, u.name AS owner_name FROM claims c JOIN users u ON u.id = c.user_id ORDER BY c.created_at DESC"
    : "SELECT * FROM claims WHERE user_id = $1 ORDER BY created_at DESC";
  const result = user.role === "admin" || user.role === "farmer"
    ? await pool.query(query)
    : await pool.query(query, [user.id]);
  return result.rows;
}

export async function findClaim(id) {
  const result = await pool.query("SELECT * FROM claims WHERE id = $1", [id]);
  return result.rows[0];
}

export async function insertClaim({ userId, crop, description, amount }) {
  const result = await pool.query(
    "INSERT INTO claims (user_id, crop, description, amount) VALUES ($1, $2, $3, $4) RETURNING *",
    [userId, crop, description, amount],
  );
  return result.rows[0];
}

export async function editClaim(id, fields) {
  const result = await pool.query(
    `UPDATE claims SET crop = COALESCE($2, crop), description = COALESCE($3, description), amount = COALESCE($4, amount), status = COALESCE($5, status), updated_at = NOW() WHERE id = $1 RETURNING *`,
    [id, fields.crop ?? null, fields.description ?? null, fields.amount ?? null, fields.status ?? null],
  );
  return result.rows[0];
}

export async function removeClaim(id) {
  const result = await pool.query("DELETE FROM claims WHERE id = $1 RETURNING *", [id]);
  return result.rows[0];
}
