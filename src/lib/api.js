import { authClient } from "@/lib/auth-client";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

let cached = { token: null, exp: 0 };

async function getToken() {
  const now = Date.now();
  if (cached.token && cached.exp > now) return cached.token;
  try {
    const { data } = await authClient.token();
    if (data?.token) {
      // BetterAuth JWTs live ~15 min; refresh every 10 min
      cached = { token: data.token, exp: now + 10 * 60 * 1000 };
      return data.token;
    }
  } catch (e) {
    console.error("Token error:", e);
  }
  return null;
}

export function clearToken() {
  cached = { token: null, exp: 0 };
}

// Drop-in replacement for fetch() that attaches the JWT as a Bearer token.
export async function apiFetch(url, options = {}) {
  const full = url.startsWith("http") ? url : `${API_URL}${url}`;
  const token = await getToken();
  const headers = { ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (options.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";
  return fetch(full, { ...options, headers });
}
