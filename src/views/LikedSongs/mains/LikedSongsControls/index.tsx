// components
import LikedSongsActions from "../../components/LikedSongsAction";
import LikedSongsFilter from "../../components/LikedSongsFilter";

const LikedSongsControls = () => {
  return (
    <div className="flex items-center justify-between px-8 pt-1 pb-4">
      <LikedSongsActions />
      <LikedSongsFilter />
    </div>
  );
};

export default LikedSongsControls;
