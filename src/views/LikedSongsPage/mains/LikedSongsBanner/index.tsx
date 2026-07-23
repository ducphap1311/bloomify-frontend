// components
import LikedSongsCover from "../../components/LikedSongsCover";
import LikedSongsInfo from "../../components/LikedSongsInfo";

const LikedSongsBanner = () => {
  return (
    <div className="to-background bg-linear-to-b from-violet-500/10 p-8">
      <div className="flex items-center gap-6">
        <LikedSongsCover />
        <LikedSongsInfo />
      </div>
    </div>
  );
};

export default LikedSongsBanner;
