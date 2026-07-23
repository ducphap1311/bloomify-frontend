// components
import PlayButton from "../PlayButton";
import ShuffleButton from "../ShuffleButton";
import DownloadButton from "../DownloadButton";

const LikedSongsActions = () => {
  return (
    <div className="flex items-center gap-5">
      <PlayButton />
      <ShuffleButton />
      <DownloadButton />
    </div>
  );
};

export default LikedSongsActions;
