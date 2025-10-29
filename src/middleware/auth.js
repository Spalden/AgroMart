import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";

// General auth middleware (checks token)
export async function authenticate(req, res, next) {
  const token =
    req.cookies?.auth_token ||
    req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); 

    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    req.user = user; // attach user info to request
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}

// Admin-only middleware
export function isAdmin(req, res, next) {
  const token =
    req.cookies?.auth_token ||
    req.headers["authorization"]?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "No token provided" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "ADMIN") {
      return res
        .status(403)
        .json({ message: "Access denied. Admin only." });
    }

    req.user = decoded; // store user info for controller use
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
}
