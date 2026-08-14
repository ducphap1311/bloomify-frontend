// libs
import { useQuery } from "@tanstack/react-query";
// types
import type { ISong } from "@/types/common";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { SEARCH_SONGS } = CONSTANTS.ENDPOINTS;

const useSearchSongs = (query: string) =>
  useQuery({
    queryKey: [SEARCH_SONGS, query],
    queryFn: async ({ signal }) => {
      const { data } = await axiosClient.get<{ songs: ISong[] }>(SEARCH_SONGS, {
        params: { q: query },
        signal
      });

      return data;
    },
    enabled: query.trim().length > 0
  });

export default useSearchSongs;
