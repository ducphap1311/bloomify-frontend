// components
import LikedSongsCover from "../../components/LikedSongsCover";
import LikedSongsInfo from "../../components/LikedSongsInfo";
import AddSongDialog from "../../components/AddSongDialog";

const LikedSongsBanner = () => {
  return (
    <div className="to-background bg-linear-to-b from-violet-500/10 px-4 py-5 md:p-6 lg:p-8">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <div className="flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:items-end sm:gap-6">
          <LikedSongsCover />
          <LikedSongsInfo />
        </div>
        <AddSongDialog />
      </div>
    </div>
  );
};

export default LikedSongsBanner;
