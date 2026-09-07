"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { HISTORY } = CONSTANTS.ENDPOINTS;

const useClearHistory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => axiosClient.delete(HISTORY),
    onSuccess: () => {
      // 204 → history chắc chắn rỗng: set thẳng cache (Home + trang history),
      // không cần refetch chỉ để nhận về mảng rỗng
      queryClient.setQueriesData({ queryKey: [HISTORY] }, []);
    }
  });
};

export default useClearHistory;
