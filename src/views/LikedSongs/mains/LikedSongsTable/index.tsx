// components
import LikedSongsList from "../../components/LikedSongsList";
import LikedSongsTableHeader from "../../components/LikedSongsTableHeader";

const LikedSongsTable = () => {
  return (
    <div className="px-8">
      <LikedSongsTableHeader />
      <LikedSongsList />
    </div>
  );
};

export default LikedSongsTable;
