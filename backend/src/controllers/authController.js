import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin } from "../utils/validator.js";
import {
  signToken,
  COOKIE_NAME,
  cookieOptions,
  clearCookieOptions,
} from "../utils/token.js";
import {
  createUser,
  findByEmail,
  findById,
  findByIdWithPassword,
  updateUserProfile,
  updateUserPassword,
} from "../models/userModel.js";

export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const phone = req.body.phone ? String(req.body.phone).trim() : null;
  const location = req.body.location
    ? String(req.body.location).trim()
    : "Kathmandu, Nepal";

  const existing = await findByEmail(email);
  if (existing) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const user = await createUser({
    name,
    email,
    passwordHash,
    phone,
    location,
    role: "user",
  });

  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.status(201).json({
    message: "Registered successfully",
    token,
    user,
  });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }

  const email = req.body.email.trim().toLowerCase();
  const user = await findByEmail(email);
  const passwordMatches = user
    ? await bcrypt.compare(req.body.password, user.password_hash)
    : false;

  if (!user || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }
  if (user.status === "suspended") {
    throw new AppError("Account is suspended. Contact administrator.", 403);
  }

  const token = signToken(user.id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      location: user.location,
      role: user.role,
      status: user.status,
    },
  });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}

export async function getMe(req, res) {
  const user = await findById(req.user.id);
  res.json({ user });
}

export async function updateProfile(req, res) {
  const { name, phone, location } = req.body ?? {};
  if (
    name !== undefined &&
    (typeof name !== "string" || name.trim().length < 2)
  ) {
    throw new AppError("Full name must be at least 2 characters", 400);
  }

  const updated = await updateUserProfile(req.user.id, {
    name: name ? name.trim() : undefined,
    phone: phone !== undefined ? String(phone).trim() : undefined,
    location: location ? String(location).trim() : undefined,
  });

  res.json({ message: "Profile updated successfully", user: updated });
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body ?? {};
  if (!currentPassword || !newPassword) {
    throw new AppError("Current password and new password are required", 400);
  }
  if (typeof newPassword !== "string" || newPassword.length < 8) {
    throw new AppError("New password must be at least 8 characters", 400);
  }

  const user = await findByIdWithPassword(req.user.id);
  const matches = await bcrypt.compare(currentPassword, user.password_hash);
  if (!matches) {
    throw new AppError("Current password is incorrect", 401);
  }

  const passwordHash = await bcrypt.hash(newPassword, 10);
  await updateUserPassword(req.user.id, passwordHash);
  res.json({ message: "Password changed successfully" });
}
