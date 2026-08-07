// libs
import { useMutation } from "@tanstack/react-query";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/lib/axios";

const { SIGN_OUT } = CONSTANTS.ENDPOINTS;

const useSignOut = () =>
  useMutation({
    mutationFn: () => axiosClient.post(SIGN_OUT)
  });

export default useSignOut;
