// libs
import { useMutation, useQueryClient } from "@tanstack/react-query";
// contexts
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import axiosClient from "@/services/axios";
import CONSTANTS from "@/constants";
import { ISong } from "@/types/common";

const { GET_LIKED_SONGS } = CONSTANTS.ENDPOINTS;
const { LIKED_QUEUE_ID } = CONSTANTS;

const useDeleteLikedSong = () => {
  const queryClient = useQueryClient();
  const { currentQueueId, removeFromQueue } = usePlayer();

  return useMutation({
    mutationFn: (id: string) => axiosClient.delete(`${GET_LIKED_SONGS}/${id}`),
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: [GET_LIKED_SONGS] });
      const previous = queryClient.getQueryData<ISong[]>([GET_LIKED_SONGS]);

      queryClient.setQueryData<ISong[]>([GET_LIKED_SONGS], (old = []) =>
        old.filter((s) => s._id !== id)
      );

      return { previous };
    },
    onSuccess: (_data, id) => {
      if (currentQueueId === LIKED_QUEUE_ID) removeFromQueue(id);
    },
    onError: (_err, _id, context) => {
      if (context?.previous)
        queryClient.setQueryData([GET_LIKED_SONGS], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: [GET_LIKED_SONGS] });
    }
  });
};

export default useDeleteLikedSong;
