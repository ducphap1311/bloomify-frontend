"use client";
// components
import LikedSongRow from "../LikedSongRow";
import SongRowSkeleton from "../SongRowSkeleton";
import LikedSongsError from "../LikedSongsError";
import LikedSongEmpty from "../LikedSongEmpty";
// hooks
import useLikedSongs from "@/hooks/useLikedSongs";

const LikedSongsList = () => {
  const { data: songs, isLoading, isError, refetch } = useLikedSongs();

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

  return (
    <div className="mt-2 flex flex-col">
      {songs.map((song, index) => (
        <LikedSongRow key={song._id} song={song} index={index} />
      ))}
    </div>
  );
};

export default LikedSongsList;
