// types
import type { IPlaylistDetails } from "@/types/common";
// others
import CONSTANTS from "@/constants";
import axiosClient from "@/services/axios";

const { PLAYLISTS } = CONSTANTS.ENDPOINTS;

export const getPlaylistQueryKey = (id: string, search: string = "") =>
  search ? [PLAYLISTS, id, search] : [PLAYLISTS, id];

export const getPlaylist = async (
  id: string,
  { search, signal }: { search?: string; signal?: AbortSignal } = {}
) => {
  const { data } = await axiosClient.get<{ playlist: IPlaylistDetails }>(
    `${PLAYLISTS}/${id}`,
    {
      params: { ...(search && { q: search }) },
      signal
    }
  );

  return data.playlist;
};
