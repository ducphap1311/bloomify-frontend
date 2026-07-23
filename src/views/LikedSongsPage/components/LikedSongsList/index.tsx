"use client";
// components
import LikedSongRow from "../LikedSongRow";
// hooks
import useLikedSongs from "@/hooks/useLikedSongs";

const LikedSongsList = () => {
  const { data: songs, isLoading, isError } = useLikedSongs();

  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    return <div>Failed to load favorite songs</div>;
  }

  if (!songs?.length) {
    return <div>No songs yet to play</div>;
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
