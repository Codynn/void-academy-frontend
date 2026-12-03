export const updateProfilePic = async (pfpFile: File | Blob) => {
  const pfpSchema = new FormData();
  pfpSchema.append("file", pfpFile);
  pfpSchema.append("upload_preset", "oenqkbeb");
try{
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/dohth1rzz/image/upload`,
      {
        method: 'POST',
        body: pfpSchema,
      }
    );
    const data = await res.json();
    if (res.ok) {
      return data.secure_url;
    } else {
      throw new Error('Failed to update profile picture');
    }
  } catch (error) {
    throw new Error('Failed to update profile picture');
  }

};
