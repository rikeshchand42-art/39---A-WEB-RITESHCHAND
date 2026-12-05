import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { initDb } from "../config/initdb.js";
import { createUser, findByEmail } from "../models/userModel.js";

async function seedUsers() {
  await initDb();

  const existingAdmin = await findByEmail("admin@disasteralert.com");
  if (!existingAdmin) {
    await createUser({
      name: "Admin User",
      email: "admin@disasteralert.com",
      passwordHash: await bcrypt.hash("Admin@1234", 10),
      phone: "+977-9800000001",
      location: "Kathmandu Headquarters",
      role: "admin",
    });
  }

  const existingUser = await findByEmail("ritesh@disasteralert.com");
  if (!existingUser) {
    await createUser({
      name: "Ritesh Chand",
      email: "ritesh@disasteralert.com",
      passwordHash: await bcrypt.hash("User@1234", 10),
      phone: "+977-9841234567",
      location: "New Baneshwor, Kathmandu",
      role: "user",
    });
  }

  console.log("Users seeded successfully.");
}

try {
  await seedUsers();
} finally {
  await pool.end();
}
