// components
import LikedSongsList from "../../components/LikedSongsList";
import LikedSongsTableHeader from "../../components/LikedSongsTableHeader";

const LikedSongsTable = () => {
  return (
    <div className="px-4 md:px-6 lg:px-8">
      <LikedSongsTableHeader />
      <LikedSongsList />
    </div>
  );
};

export default LikedSongsTable;
