// components
import LikedSongsActions from "../../components/LikedSongsAction";
import LikedSongsFilter from "../../components/LikedSongsFilter";

const LikedSongsControls = () => {
  return (
    <div className="flex items-center justify-between px-8 py-4">
      <LikedSongsActions />
      <LikedSongsFilter />
    </div>
  );
};

export default LikedSongsControls;
