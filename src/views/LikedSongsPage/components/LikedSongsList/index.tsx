// components
import LikedSongRow from "../LikedSongRow";
// others
import { LIKED_SONGS } from "@/mocks/likedSongs";

const LikedSongsList = () => {
  return (
    <div className="mt-2 flex flex-col">
      {LIKED_SONGS.map((song, index) => (
        <LikedSongRow key={song.id} song={song} index={index} />
      ))}
    </div>
  );
};

export default LikedSongsList;
