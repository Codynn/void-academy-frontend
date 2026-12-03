const TOKEN_COOKIE = "va-token";
const TOKEN_DAYS = 15;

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

export interface AuthHint {
  _id?: string;
  first_name?: string;
  last_name?: string;
  profile_picture?: string;
}

export const AUTH_HINT_KEY = "va-auth-hint";

export const readAuthHint = (): AuthHint | null => {
  try {
    const raw = localStorage.getItem(AUTH_HINT_KEY);
    return raw ? (JSON.parse(raw) as AuthHint) : null;
  } catch {
    return null;
  }
};

export const writeAuthHint = (user: AuthHint) => {
  try {
    localStorage.setItem(AUTH_HINT_KEY, JSON.stringify({
      _id: user._id,
      first_name: user.first_name,
      last_name: user.last_name,
      profile_picture: user.profile_picture,
    }));
  } catch {}
};

export const clearAuthHint = () => {
  try {
    localStorage.removeItem(AUTH_HINT_KEY);
  } catch {}
};
