import pool from "../config/db.js";

try {
  await pool.query("DROP TABLE IF EXISTS users CASCADE");
  console.log("Users table dropped. Restart the server or run npm run seed to recreate it.");
} finally {
  await pool.end();
}
