// components
import LikedSongsBanner from "./mains/LikedSongsBanner";
import LikedSongsControls from "./mains/LikedSongsControls";
import LikedSongsTable from "./mains/LikedSongsTable";

const LikedSongsPage = () => {
  return (
    <div className="flex flex-col">
      <LikedSongsBanner />
      <LikedSongsControls />
      <LikedSongsTable />
    </div>
  );
};

export default LikedSongsPage;
