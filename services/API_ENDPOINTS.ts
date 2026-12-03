import BASE_API_URL from "@/services/axiosInstance";

export const API_ENDPOINTS = {
  COURSE: `${BASE_API_URL}/course`,
  PROFILE: `${BASE_API_URL}/user/profile`,
  LEADERBOARD: `${BASE_API_URL}/leaderboard`,
  BENOVELENTS: `${BASE_API_URL}/benovelents`,
  Promo: {
    apply: `${BASE_API_URL}/promo/apply`,
  },
  REVIEWS: {
    REVIEW_OF_ITEM: (courseId: string) => `${BASE_API_URL}/review/${courseId}`,
  },
  Course: {
    LessonData: (courseId: string, lessonId: string) =>
      `${BASE_API_URL}/course/${courseId}/lesson/${lessonId}`,
    ProgressData: (courseId: string) =>
      `${BASE_API_URL}/course/${courseId}/progress`,
    courseCategory: `${BASE_API_URL}/category`,
  },
};
