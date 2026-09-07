// components
import LikedSongsCover from "../../components/LikedSongsCover";
import LikedSongsInfo from "../../components/LikedSongsInfo";
import AddSongDialog from "../../components/AddSongDialog";

const LikedSongsBanner = () => {
  return (
    <div className="to-background bg-linear-to-b from-violet-500/10 p-8">
      <div className="flex items-end justify-between gap-6">
        <div className="flex items-end gap-6">
          <LikedSongsCover />
          <LikedSongsInfo />
        </div>
        <AddSongDialog />
      </div>
    </div>
  );
};

export default LikedSongsBanner;
