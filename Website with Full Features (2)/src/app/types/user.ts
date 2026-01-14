// src/app/types/user.ts
export type UserRole = "ADMIN" | "USER" | string;

export type User = {
  id: number;
  name: string;
  email: string;
  password?: string;
  phone?: string | null;
  birthday?: string | null;
  avatar?: string | null;
  gender?: boolean;
  role?: UserRole;
};
