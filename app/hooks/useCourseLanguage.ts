import { useQuery } from "@tanstack/react-query";
import { Axios } from "@/services/axiosInstance";

export function useCourseLanguage(courseId: string): string | undefined {
  const { data } = useQuery<any>({
    queryKey: ["courseLanguage", courseId],
    enabled: Boolean(courseId),
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const res = await Axios.get(`/course/${courseId}`);
      return res.data;
    },
  });

  return data?.foundCourse?.language?.toLowerCase();
}
