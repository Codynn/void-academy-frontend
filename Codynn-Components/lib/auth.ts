// Every client-side touch of the auth token goes through this file. When the
// token moves to an httpOnly cookie, only getToken/setToken/clearToken and
// authHeaders need to change (e.g. switch to credentials: "include" and a
// server route for login/logout).

const TOKEN_COOKIE = "token";
const TOKEN_DAYS = 15;

// No "use client" imports here: this file is also imported by server code
// (axios instances used in server actions), where document is undefined.
const readCookie = (name: string): string => {
  if (typeof document === "undefined") return "";
  const hit = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  if (!hit) return "";
  const raw = hit.slice(name.length + 1);
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
};

export const getToken = (): string => readCookie(TOKEN_COOKIE);

export const setToken = (token: string) => {
  if (typeof document === "undefined") return;
  const expires = new Date(Date.now() + TOKEN_DAYS * 864e5).toUTCString();
  document.cookie = `${TOKEN_COOKIE}=${encodeURIComponent(token)}; path=/; expires=${expires};`;
};

export const clearToken = () => {
  if (typeof document === "undefined") return;
  document.cookie = `${TOKEN_COOKIE}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

export const authHeaders = (): Record<string, string> => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Minimal, non-sensitive snapshot of the last logged-in user. Only used to
// render the right navbar state during the first moments of a page load while
// the real profile request is in flight. Never read once the request settles.
const HINT_KEY = "codynn-auth-hint";

export interface AuthHint {
  _id?: string;
  first_name?: string;
  last_name?: string;
  profile_picture?: string;
}

export const AUTH_HINT_KEY = HINT_KEY;

export const readAuthHint = (): AuthHint | null => {
  try {
    const raw = localStorage.getItem(HINT_KEY);
    return raw ? (JSON.parse(raw) as AuthHint) : null;
  } catch {
    return null;
  }
};

export const writeAuthHint = (user: AuthHint) => {
  try {
    localStorage.setItem(
      HINT_KEY,
      JSON.stringify({
        _id: user._id,
        first_name: user.first_name,
        last_name: user.last_name,
        profile_picture: user.profile_picture,
      }),
    );
  } catch {}
};

export const clearAuthHint = () => {
  try {
    localStorage.removeItem(HINT_KEY);
    localStorage.removeItem("cachedUserData-nav");
  } catch {}
};
