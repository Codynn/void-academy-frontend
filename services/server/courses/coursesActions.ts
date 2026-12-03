"use server";
import BASE_API_URL, { Axios } from "@/services/axiosInstance";

export async function getCourseData() {
  try {
    const response = await Axios.get(`/course`);
    return response.data;
  } catch {
    return {};
  }
}

export async function getCourse(courseIdOrSlug: string) {
  try {
    const response = await Axios.get(`/course/${courseIdOrSlug}`);
    return response.data;
  } catch {
    return {};
  }
}

export async function getLessonData(courseId: string) {
  try {
    const res = await Axios.get(`/course/${courseId}/lesson`);
    return res.data;
  } catch {
    return {};
  }
}

export async function getCourseCategories() {
  try {
    const res = await Axios.get("/category");
    return res.data;
  } catch {
    return [];
  }
}

export async function getChapter(courseId: string, lessonId: string, chapterId: string) {
  try {
    const res = await Axios.get(`/course/${courseId}/lesson/${lessonId}/chapter/${chapterId}`);
    return res.data;
  } catch {
    return null;
  }
}
