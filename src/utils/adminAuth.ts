import { NextRequest } from "next/server";
import { verifyToken } from "./verifyToken";

export async function adminAuth(req : NextRequest) {
  const token = req.cookies.get("auth_token")?.value;
  if (!token) return { ok: false, reason: "no_token" };

  const secretStr = process.env.JWT_SECRET;
  if (!secretStr) throw new Error("JWT_SECRET is not set");

  try {
    const secret = new TextEncoder().encode(secretStr);
    const payload = await verifyToken(token , secret);
    
    if (payload.role !== "admin") return { ok: false, reason: "not_admin" };

    return { ok: true };
  } catch {
    return { ok: false, reason: "invalid_token" };
  }
}
