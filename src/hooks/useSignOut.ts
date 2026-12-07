// libs
import { useMutation } from "@tanstack/react-query";
import { googleLogout } from "@react-oauth/google";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";
import {
  broadcastSignOut,
  getCurrentUser,
  removeAccessToken
} from "@/services/auth";
import { clearPlayerState } from "@/services/player/playerStorage";

const { SIGN_OUT } = CONSTANTS.ENDPOINTS;
const { AUTH_SIGN_IN } = CONSTANTS.ROUTES;

const useSignOut = () =>
  useMutation({
    mutationFn: () => axiosClient.post(SIGN_OUT),
    onSettled: () => {
      const user = getCurrentUser();
      if (user) clearPlayerState(user.id);

      googleLogout();
      removeAccessToken();
      broadcastSignOut();
      window.location.replace(AUTH_SIGN_IN);
    }
  });

export default useSignOut;
