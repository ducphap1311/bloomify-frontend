"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// hooks
import { usePlayer } from "@/hooks";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

const useClearHistory = () => {
  const queryClient = useQueryClient();
  const { resetRecordedTrack } = usePlayer();

  return useMutation({
    mutationFn: () => axiosClient.delete(HISTORY),
    onSuccess: () => {
      resetRecordedTrack();
      queryClient.resetQueries({ queryKey: [HISTORY] });
    }
  });
};

export default useClearHistory;
