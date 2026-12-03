import { API_ENDPOINTS } from "../services/API_ENDPOINTS";
import type { IUser } from "../types/types";
import { authHeaders } from "./auth";

export type ProfileResult =
  | { state: "ok"; user: IUser }
  | { state: "unauthorized" }
  | { state: "error" };

// Distinguishes "not logged in" from a transient failure so a network blip
// never logs the user out of the UI.
export async function fetchProfile(): Promise<ProfileResult> {
  try {
    const res = await fetch(`${API_ENDPOINTS.PROFILE}`, {
      cache: "no-cache",
      headers: authHeaders(),
    });

    if (res.ok) {
      const data = await res.json();
      return data?.profile
        ? { state: "ok", user: data.profile }
        : { state: "unauthorized" };
    }
    if (res.status === 401 || res.status === 403) {
      return { state: "unauthorized" };
    }
    return { state: "error" };
  } catch (err) {
    console.error("Error while fetching user data", err);
    return { state: "error" };
  }
}

export async function getUserData(): Promise<IUser | null> {
  const result = await fetchProfile();
  return result.state === "ok" ? result.user : null;
}
