import { useMutation, useQuery } from "@tanstack/react-query";
import BASE_API_URL, { Axios } from "../axiosInstance";

export const useGetSavedBundles = () => {
  return useQuery({
    queryKey: ["savedBundles"],
    queryFn: async () => {
      const response = await Axios.get(`${BASE_API_URL}/challengeBundle/saved`);
        return response.data;
    },
     refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};


export const useSaveBundle = () => {
    return useMutation({
        mutationFn: async (id: string) => {
            const response = await Axios.post(`${BASE_API_URL}/challengeBundle/save/${id}`,{});
            return response.data;
        }
    })
}