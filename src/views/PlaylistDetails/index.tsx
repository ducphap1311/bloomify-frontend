"use client";
// components
import PlaylistBanner from "./mains/PlaylistBanner";
import PlaylistDetailsSkeleton from "./mains/PlaylistDetailsSkeleton";
import PlaylistNotFound from "./mains/PlaylistNotFound";
import PlaylistSongList from "./mains/PlaylistSongList";
// hooks
import { useSearchQueryParam } from "@/hooks";
import usePlaylist from "./hooks/usePlaylist";

const PlaylistDetails = ({ id }: { id: string }) => {
  const { query, setQuery, debouncedQuery } = useSearchQueryParam();
  const isSearching = !!debouncedQuery.trim();
  const {
    data: playlist,
    isLoading,
    isFetching,
    isError
  } = usePlaylist(id, debouncedQuery);

  const isSearchPending = isFetching || query.trim() !== debouncedQuery.trim();

  if (isLoading) return <PlaylistDetailsSkeleton />;

  if (isError || !playlist) return <PlaylistNotFound />;

  return (
    <div className="flex flex-col">
      <PlaylistBanner {...{ playlist, query, setQuery }} />
      <PlaylistSongList
        {...{ playlist, isSearching, isSearchPending }}
        query={debouncedQuery}
      />
    </div>
  );
};

export default PlaylistDetails;
