"use client";
// libs
import { keepPreviousData, useQuery } from "@tanstack/react-query";
// others
import {
  getPlaylist,
  getPlaylistQueryKey
} from "@/services/playlist/getPlaylist";

const usePlaylist = (id: string, search: string = "") => {
  const trimmed = search.trim();

  return useQuery({
    queryKey: getPlaylistQueryKey(id, trimmed),
    queryFn: ({ signal }) => getPlaylist(id, { search: trimmed, signal }),
    enabled: !!id,
    placeholderData: keepPreviousData
  });
};

export default usePlaylist;
