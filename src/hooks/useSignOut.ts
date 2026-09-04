// libs
import { useMutation } from "@tanstack/react-query";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/lib/axios";
import { broadcastSignOut, removeAccessToken } from "@/lib/auth";

const { SIGN_OUT } = CONSTANTS.ENDPOINTS;
const { AUTH_SIGN_IN } = CONSTANTS.ROUTES;

const useSignOut = () =>
  useMutation({
    mutationFn: () => axiosClient.post(SIGN_OUT),
    onSettled: () => {
      removeAccessToken();
      broadcastSignOut();
      window.location.replace(AUTH_SIGN_IN);
    }
  });

export default useSignOut;
