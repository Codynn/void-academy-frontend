"use server";

import BASE_API_URL, { Axios } from "@/services/axiosInstance";

export async function getLangauges() {
  try {
    const res = await Axios.get(`${BASE_API_URL}/language`);
    return res.data;
  } catch (error) {
    return [];
  }
}
