// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;

const useDeleteLikedSong = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => axiosClient.delete(`${GET_LIKED_SONGS}/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GET_LIKED_SONGS] });
    }
  });
};

export default useDeleteLikedSong;
