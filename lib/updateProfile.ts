import { authHeaders } from "@/lib/auth";
import BASE_API_URL from "@/services/axiosInstance";

export async function updateProfile(updatedProfileData: any) {
  try {
    const res = await fetch(`${BASE_API_URL}/profile/user`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(updatedProfileData),
    });

    const data = await res.json();

    return res;
  } catch (error) {
    throw new Error("Error updating profile");
  }
}
