"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { USERS_ME, USERS_ME_AVATAR } = CONSTANTS.ENDPOINTS;

const useUploadAvatar = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("avatar", file);

      return axiosClient.post(USERS_ME_AVATAR, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [USERS_ME] });
    }
  });
};

export default useUploadAvatar;
