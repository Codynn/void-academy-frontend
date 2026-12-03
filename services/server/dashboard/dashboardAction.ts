"use server";

import BASE_API_URL, { Axios } from "@/services/axiosInstance";
import { cookies } from "next/headers";

export const getDashboardData = async () => {
    let token = cookies().get("token")?.value ?? "";
  try {
    const res = await Axios.get(`${BASE_API_URL}/profile/dashboardData`, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  } catch (error) {
    return {};
  }
};
