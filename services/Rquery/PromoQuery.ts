import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Axios } from "../axiosInstance";
import { API_ENDPOINTS } from "../API_ENDPOINTS";

export type PromoResourceType =
  | "CHALLENGE_BUNDLES"
  | "COURSE"
  | "QUIZ_BUNDLES"
  | "COIN";

export type PromoApplyResult = {
  success: boolean;
  message: string;
  data?: {
    application: any;
    resourceType: PromoResourceType;
    enrollment?: any;
    transaction?: any;
    /** Slug (or id) of the granted resource — used to build the follow-up link. */
    redirectId?: string;
    resourceName?: string;
  };
};

// Redeem a promo code. The grant (course / challenge-bundle / quiz-bundle
// enrollment, or a coin reward) happens server-side; the response tells us
// what was actually granted.
export const useApplyPromoCode = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      const response = await Axios.post(API_ENDPOINTS.Promo.apply, { code });
      return response.data as PromoApplyResult;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["CourseProgress"] });
    },
  });
};
