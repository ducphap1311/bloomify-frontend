// libs
import { keepPreviousData, useQuery } from "@tanstack/react-query";
// types
import type { IVideoSong } from "@/types/Header";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { SEARCH_SONGS } = CONSTANTS.ENDPOINTS;

const useSearchSongs = (query: string) =>
  useQuery({
    queryKey: [SEARCH_SONGS, query],
    queryFn: async ({ signal }) => {
      const response = await axiosClient.get<IVideoSong[]>(SEARCH_SONGS, {
        params: { q: query },
        signal
      });

      return response.data;
    },
    enabled: query.trim().length > 0,
    placeholderData: keepPreviousData
  });

export default useSearchSongs;
