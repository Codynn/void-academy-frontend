"use server";

import { Axios } from "@/services/axiosInstance";

export async function getCourseCategories() {
  try {
    const res = await Axios("/coursesCategory");
    return res.data;
  } catch (error) {
    return [];
  }
}
