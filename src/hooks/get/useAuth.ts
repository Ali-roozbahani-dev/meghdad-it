import { JwtAuthPayload } from "@/types/payloadsT";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

async function authHandler(): Promise<JwtAuthPayload | null> {
  try {
    const res = await axios.get<{ user: JwtAuthPayload }>("/api/auth/me");
    return res.data.user;
  } catch {
    return null;
  }
}

export function useAuth() {
  return useQuery({
    queryKey: ["user"],
    queryFn: authHandler,
    staleTime: Infinity,
  });
}
