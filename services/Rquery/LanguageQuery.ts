import { useQuery } from "@tanstack/react-query";
import { getLangauges } from "../server/language/languageActions";
import BASE_API_URL, { Axios } from "../axiosInstance";

export const useGetAllLanguages = () => {
  return useQuery({
    queryKey: ["languages"],
    queryFn: async () => {
      const res = await Axios.get(`${BASE_API_URL}/language`);
      return res.data;
    },
     refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};
