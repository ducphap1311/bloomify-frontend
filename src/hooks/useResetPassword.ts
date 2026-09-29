// libs
import { useMutation } from "@tanstack/react-query";
// types
import type { TResetPasswordValues } from "@/types/ForgotPassword";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";

const { RESET_PASSWORD } = CONSTANTS.ENDPOINTS;

const useResetPassword = () => {
  return useMutation({
    mutationFn: async (payload: { resetToken: string; password: string }) => {
      const { data } = await axiosClient.post<TResetPasswordValues>(
        RESET_PASSWORD,
        payload
      );
      return data;
    }
  });
};

export default useResetPassword;
