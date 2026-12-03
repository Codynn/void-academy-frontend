import { useMutation, useQuery } from "@tanstack/react-query";
import { Axios } from "../axiosInstance";

export const useGetVideoCourses = () => {
  return useQuery({
    queryKey: ["video-courses"],
    queryFn: async () => {
      const response = await Axios.get("/video-content?all=true");
      return response.data;
    },
  });
};

export const useGetLatestVideoCourses = (
  page: string,
  limit: string,
  language: string,
) => {
  return useQuery({
    queryKey: ["video-courses", page, limit, language],
    queryFn: async () => {
      const response = await Axios.get(
        `/video-content/latest?all=${process.env.NODE_ENV === "development" ? "true" : ""}&page=${page}&language=${language}&limit=${limit}`,
      );
      return response.data;
    },
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};

export const useGetVideoCourseById = (id: string) => {
  return useQuery({
    queryKey: ["video-course", id],
    queryFn: async () => {
      const response = await Axios.get(`/video-content/${id}`);
      return response.data;
    },
  });
};

// EPISODES
export const useGetEpisodeById = (id: string) => {
  return useQuery({
    queryKey: ["episode", id],
    queryFn: async () => {
      const response = await Axios.get(`/episodes/${id}`);
      return response.data;
    },
  });
};

export const useEnrollToVideoCourse = () => {
  return useMutation({
    mutationFn: (courseId: string) =>
      Axios.post(`/video-content/enroll/${courseId}`),
  });
};

export const useEnrollmentCheckup = (courseId: string) => {
  return useQuery({
    queryKey: ["video-course-enrollment", courseId],
    queryFn: async () => {
      const response = await Axios.get(
        `/video-content/enrollmentLookup/${courseId}`,
      );
      return response.data;
    },
  });
};

export const useRegisterProgressVideo = () => {
  return useMutation({
    mutationFn: (data: { videoCourseId: string; episodeId: string }) =>
      Axios.patch(`/video-content//registerProgress`, data),
  });
};
