import { useQuery } from "@tanstack/react-query";
import BASE_API_URL, { Axios } from "../axiosInstance";

export const useGetCertificate = (id: string) => {
  return useQuery({
    queryKey: ["certificate", id],
    queryFn: async () => {
      const response = await Axios.get(
        `${BASE_API_URL}/certificate/lookup/${id}`
      );
      return response.data;
    },
     refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};


export const useGetMyCertificates = () => {
  return useQuery({
    queryKey: ["myCertificates"],
    queryFn: async () => {
      const response = await Axios.get(`${BASE_API_URL}/certificate/my`);
      return response.data;
    },
     refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};