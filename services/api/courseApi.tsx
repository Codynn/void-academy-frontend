import { authHeaders } from "@/lib/auth";
import { useEffect } from "react";
import toast from "react-hot-toast";

export const useGetChapterById = (setChapterData: any) => {
  useEffect(() => {
    fetch(
      "https://api.codynn.com/api/course/65ce1a4afc25b0121865f1e5/lesson/65ce1df5fc25b01218661345/chapter/65ce41f1fc25b01218663731",
      {
        method: "GET",
        headers: { ...authHeaders() },
      }
    )
      .then((res) => res.json())
      .then((data) => setChapterData())
      .catch((err: any) => {
        toast.error(err?.message || "Something went wrong.");
      });
  }, []);
};
