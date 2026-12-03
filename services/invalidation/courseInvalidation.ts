"use server";
import { revalidatePath } from "next/cache";

export async function revalidateCourse(slug: string) {
  revalidatePath(`/courses/${slug}`); // Re-fetch the course page
}

export async function revalidateVideoCourse(slug: string) {
  revalidatePath(`/video/${slug}`); // Re-fetch the video course page
}