
export type JwtAuthPayload  = {
  id: string;
  userName: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
};