// Small helper for calling the server.
// Locally VITE_API_URL is empty, so "/api/..." goes through the Vite proxy.
// In production it is the server's full address, e.g. https://doorly-api.onrender.com
const API_URL = import.meta.env.VITE_API_URL || "";

export const TOKEN_KEY = "token";

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error || "Something went wrong. Please try again");
    this.status = status;
    this.errors = body?.errors || {}; // field errors, e.g. { email: "..." }
  }
}

export async function api(path, { method = "GET", body } = {}) {
  const headers = { "Content-Type": "application/json" };
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(`${API_URL}/api${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(0, { error: "Cannot reach the server. Check your connection" });
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, data);
  return data;
}
