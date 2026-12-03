import { useMutation, useQuery } from "@tanstack/react-query";
import { Axios } from "../axiosInstance";

export const useGetCourseCategories = () => {
  return useQuery({
    queryKey: ["courseCategories"],
    queryFn: async () => {
      const res = await Axios.get("/category");
      return res.data;
    },
  });
};

// No-op stubs for components that expect enrollment/progress hooks
export const useEnrollToCourse = () => useMutation({ mutationFn: async (_data?: any): Promise<any> => ({}) });
export const useRegisterProgress = () => useMutation({ mutationFn: async (_data?: any): Promise<any> => ({}) });
export const useGetEnrolledCourses = (_enabled?: boolean) => useQuery({ queryKey: ["none"], queryFn: async () => [], enabled: false });

const emptyCourseList = async () => ({ data: { trendingCourses: [], latestCourses: [], featuredCourses: [], courses: [], total: 0, totalPages: 0 } });
export const useGetFeaturedCourses = (_page?: any, _limit?: any, _filter?: any, _enabled?: any) =>
  useQuery({ queryKey: ["featured", _page, _limit, _filter], queryFn: emptyCourseList, enabled: _enabled !== false });
export const useGetTrendingCourses = (_page?: any, _limit?: any, _filter?: any, _enabled?: any) =>
  useQuery({ queryKey: ["trending", _page, _limit, _filter], queryFn: emptyCourseList, enabled: _enabled !== false });
export const useGetLatestCourses = (_page?: any, _limit?: any, _filter?: any, _enabled?: any) =>
  useQuery({ queryKey: ["latest", _page, _limit, _filter], queryFn: emptyCourseList, enabled: _enabled !== false });

export const useGetCourseApprove = (courseId: string) => {
  return useQuery({
    queryKey: ["course", courseId],
    queryFn: async () => {
      const res = await Axios.get(`/course/${courseId}`);
      return res.data;
    },
    enabled: !!courseId,
  });
};
