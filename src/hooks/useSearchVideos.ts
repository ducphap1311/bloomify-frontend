// libs
import { keepPreviousData, useQuery } from "@tanstack/react-query";
// types
import type { IVideo } from "@/types/Header";
// others
import axiosClient from "@/lib/axios";
import CONSTANTS from "@/constants";

const { GET_SONGS } = CONSTANTS.ENDPOINTS;

const useSearchVideos = (query: string) =>
  useQuery({
    queryKey: [GET_SONGS, query],
    queryFn: async ({ signal }) => {
      const response = await axiosClient.get<IVideo[]>("/videos/search", {
        params: { q: query },
        signal
      });

      return response.data;
    },
    enabled: query.trim().length > 0,
    placeholderData: keepPreviousData
  });

export default useSearchVideos;
