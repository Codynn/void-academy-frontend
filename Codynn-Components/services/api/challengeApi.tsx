import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import baseUrl from "../baseUrl";
import { authHeaders } from "../../lib/auth";

interface PurchaseSolutionData {
  context: string;
  type: string;
  amount: number;
  contextId: string;
  message: string;
}

export const useGetSavedBundles = () => {
  return useQuery({
    queryKey: ["savedBundles"],
    queryFn: async () => {
      const response = await axios.get(`${baseUrl}/challengeBundle/saved`, {
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
      });
      return response.data;
    },
  });
};

export const useSaveBundle = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axios.post(
        `${baseUrl}/challengeBundle/save/${id}`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
            ...authHeaders(),
          },
        },
      );
      return response.data;
    },
  });
};

export const useUnSaveBundle = () => {
  return useMutation({
    mutationFn: async (id: string) => {
      const response = await axios.delete(
        `${baseUrl}/challengeBundle/unsave/${id}`,
        {
          headers: {
            ...authHeaders(),
          },
        },
      );
      return response.data;
    },
  });
};

export const useGetEnrolledBundle = () => {
  return useQuery({
    queryKey: ["enrolledBundle"],
    queryFn: async () => {
      const response = await axios.get(
        `${baseUrl}/challengeBundle/enrolledBundles`,
        {
          headers: {
            "Content-Type": "application/json",
            ...authHeaders(),
          },
        },
      );
      return response.data;
    },
  });
};

export const useEnrollBundle = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bundleId: string) => {
      const response = await axios.post(
        `${baseUrl}/challengeBundle/${bundleId}/enroll`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
            ...authHeaders(),
          },
        },
      );
      if (response) {
        queryClient.invalidateQueries({
          queryKey: ["enrolledBundle"],
        });
      }
      return response.data;
    },
  });
};

export const usePurchaseSolution = () => {
  return useMutation({
    mutationFn: async (data: PurchaseSolutionData) => {
      const response = await axios.post(`${baseUrl}/coin/transaction`, data, {
        headers: {
          "Content-Type": "application/json",
          ...authHeaders(),
        },
      });
      return response.data;
    },
  });
};

export const useGetChallengeSubmitions = (challengeId: string) => {
  return useQuery({
    queryKey: ["challengeSubmitions", challengeId],
    queryFn: async () => {
      const response = await axios.get(
        `${baseUrl}/challenge/${challengeId}/submissions`,
        {
          headers: {
            "Content-Type": "application/json",
            ...authHeaders(),
          },
        },
      );
      return response.data;
    },
  });
};
