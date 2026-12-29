import jwt from "jsonwebtoken";
import User from "../models/User.js";

export function getJwtSecret() {
  return process.env.JWT_SECRET || "dev-only-arohaforever-change-in-production";
}

export async function optionalAuth(req, _res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    req.user = null;
    return next();
  }
  const token = header.slice(7).trim();
  try {
    const decoded = jwt.verify(token, getJwtSecret());
    const user = await User.findById(decoded.sub).select("name email role");
    req.user = user || null;
  } catch {
    req.user = null;
  }
  next();
}

export async function requireAdmin(req, res, next) {
  await optionalAuth(req, res, () => {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required." });
    }
    if (!["admin", "engineer"].includes(req.user.role)) {
      return res.status(403).json({ error: "Engineer or admin role required." });
    }
    next();
  });
}
