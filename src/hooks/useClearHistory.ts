"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

const useClearHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => axiosClient.delete(HISTORY),
    onSuccess: () => {
      queryClient.resetQueries({ queryKey: [HISTORY] });
    }
  });
};

export default useClearHistory;
