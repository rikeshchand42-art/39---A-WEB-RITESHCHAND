import pool from "../config/db.js";

const PUBLIC_COLUMNS =
  "id, name, email, phone, location, role, status, created_at";

export async function createUsersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone VARCHAR(20),
      location VARCHAR(255) DEFAULT 'Kathmandu, Nepal',
      role VARCHAR(20) NOT NULL DEFAULT 'user'
        CHECK (role IN ('admin', 'user')),
      status VARCHAR(20) NOT NULL DEFAULT 'active'
        CHECK (status IN ('active', 'suspended')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0];
}

export async function findByIdWithPassword(id) {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0];
}

export async function createUser({
  name,
  email,
  passwordHash,
  phone = null,
  location = "Kathmandu, Nepal",
  role = "user",
}) {
  const result = await pool.query(
    `INSERT INTO users (name, email, password_hash, phone, location, role)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, passwordHash, phone, location, role]
  );
  return result.rows[0];
}

export async function updateUserProfile(id, { name, phone, location }) {
  const result = await pool.query(
    `UPDATE users
     SET name = COALESCE($1, name),
         phone = COALESCE($2, phone),
         location = COALESCE($3, location)
     WHERE id = $4
     RETURNING ${PUBLIC_COLUMNS}`,
    [name ?? null, phone ?? null, location ?? null, id]
  );
  return result.rows[0];
}

export async function updateUserPassword(id, passwordHash) {
  await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [
    passwordHash,
    id,
  ]);
}
