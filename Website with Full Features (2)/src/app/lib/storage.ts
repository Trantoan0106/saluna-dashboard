// src/app/lib/storage.ts
const JWT_KEY = "jwt"; // accessToken login (RAW)

export const jwtStorage = {
  get: () => localStorage.getItem(JWT_KEY) || "",
  set: (token: string) => localStorage.setItem(JWT_KEY, token),
  clear: () => localStorage.removeItem(JWT_KEY),
  key: JWT_KEY,
};

// ✅ alias để những file cũ import không bị lỗi
export const jwtTokenStorage = jwtStorage;
export const tokenStorage = {
  get: () => "",
  set: (_: string) => {},
  clear: () => {},
  key: "cybersoft_token",
};
