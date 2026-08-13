// components
import { LikedSongsFilterProvider } from "@/contexts/LikedSongFilterProvider";
import LikedSongsBanner from "./mains/LikedSongsBanner";
import LikedSongsControls from "./mains/LikedSongsControls";
import LikedSongsTable from "./mains/LikedSongsTable";

const LikedSongs = () => {
  return (
    <LikedSongsFilterProvider>
      <div className="flex flex-col">
        <LikedSongsBanner />
        <LikedSongsControls />
        <LikedSongsTable />
      </div>
    </LikedSongsFilterProvider>
  );
};

export default LikedSongs;
