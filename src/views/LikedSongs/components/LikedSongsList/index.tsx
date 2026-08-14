"use client";
// components
import LikedSongRow from "../LikedSongRow";
import SongRowSkeleton from "../SongRowSkeleton";
import LikedSongsError from "../LikedSongsError";
import LikedSongEmpty from "../LikedSongEmpty";
import LikedSongNoResults from "../LikedSongNoResults";
// hooks
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";

const LikedSongsList = () => {
  const { visibleSongs, songs, isLoading, isError, refetch, query } =
    useLikedSongsFilter();

  if (isLoading) {
    return (
      <div className="mt-2 flex flex-col">
        {Array.from({ length: 3 }).map((_, i) => (
          <SongRowSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    return <LikedSongsError onRetry={() => refetch()} />;
  }

  if (!songs?.length) {
    return <LikedSongEmpty />;
  }

  if (!visibleSongs.length) {
    return <LikedSongNoResults query={query} />;
  }

  return (
    <div className="mt-2 flex flex-col">
      {visibleSongs.map((song, index) => (
        <LikedSongRow
          key={song.videoId}
          {...{ song, index, songs: visibleSongs }}
        />
      ))}
    </div>
  );
};

export default LikedSongsList;
