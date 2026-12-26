import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createClaimsTable } from "../models/claimModel.js";
import { createNoticesTable } from "../models/noticeModel.js";
import bcrypt from "bcryptjs";
import { ensureAdminUser } from "../models/userModel.js";
export async function initDb() {
await ensureDatabase();
await testConnection();
await createUsersTable();
await createClaimsTable();
await createNoticesTable();
const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const adminPassword = process.env.ADMIN_PASSWORD;
if (adminEmail && adminPassword) {
  if (adminPassword.length < 16) throw new Error('ADMIN_PASSWORD must be at least 16 characters');
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await ensureAdminUser(process.env.ADMIN_NAME?.trim() || 'ClaimCheck Admin', adminEmail, passwordHash);
} else if (adminEmail || adminPassword) {
  throw new Error('Set both ADMIN_EMAIL and ADMIN_PASSWORD in backendB/.env');
}
}
