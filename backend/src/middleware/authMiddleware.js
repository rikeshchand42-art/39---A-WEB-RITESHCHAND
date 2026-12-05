import { AppError } from "../utils/AppError.js";
import { COOKIE_NAME, verifyToken } from "../utils/token.js";
import { findById } from "../models/userModel.js";

/**
 * Verify JWT from HTTP-only cookie or Authorization Bearer header.
 */
export async function protect(req, res, next) {
  let token = req.cookies?.[COOKIE_NAME];

  if (!token && req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    throw new AppError("Authentication required. Please log in.", 401);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError("Invalid or expired token", 401);
  }

  const user = await findById(decoded.id);
  if (!user) {
    throw new AppError("User associated with this token no longer exists", 401);
  }
  if (user.status === "suspended") {
    throw new AppError("Your account has been suspended", 403);
  }

  req.user = user;
  next();
}

/**
 * Restrict route access to specific roles (e.g. 'admin').
 */
export function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      throw new AppError("Forbidden: admin access required", 403);
    }
    next();
  };
}
