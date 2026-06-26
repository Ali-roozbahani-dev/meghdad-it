import { JwtAuthPayload } from "@/types/payloadsT";
import { jwtVerify } from "jose";

export async function verifyToken(token: string, secret: Uint8Array) {
  const { payload } = await jwtVerify(token, secret);
  return payload as JwtAuthPayload;
}
