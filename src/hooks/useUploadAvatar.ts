"use client";
// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { MY_PROFILE, MY_PROFILE_AVATAR } = CONSTANTS.ENDPOINTS;

const useUploadAvatar = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("avatar", file);

      return axiosClient.post(MY_PROFILE_AVATAR, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MY_PROFILE] });
    }
  });
};

export default useUploadAvatar;
