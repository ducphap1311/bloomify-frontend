// libs
import { useMutation } from "@tanstack/react-query";
// types
import type { IVerifyOtpResponse } from "@/types/ForgotPassword";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";

const { VERIFY_OTP } = CONSTANTS.ENDPOINTS;

const useVerifyOtp = () => {
  return useMutation({
    mutationFn: async (payload: { email: string; otp: string }) => {
      const { data } = await axiosClient.post<IVerifyOtpResponse>(
        VERIFY_OTP,
        payload
      );
      return data;
    }
  });
};

export default useVerifyOtp;
