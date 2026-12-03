import { authHeaders } from "./auth";

export const updateProfilePic = async (pfpFile: File | Blob) => {
  const pfpSchema = new FormData();
  pfpSchema.append("file", pfpFile);

  try {
    const res = await fetch(`https://api.codynn.com/api/file`, {
      method: "POST",
      headers: authHeaders(),
      body: pfpSchema,
    });
    const data = await res.json();
    if (res.ok) {
      return data.url || data.fileUrl;
    } else {
      throw new Error("Failed to update profile picture");
    }
  } catch (error) {
    throw new Error("Failed to update profile picture");
  }
};
