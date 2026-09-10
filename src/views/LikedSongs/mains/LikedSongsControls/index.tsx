// components
import LikedSongsActions from "../../components/LikedSongsAction";
import LikedSongsFilter from "../../components/LikedSongsFilter";

const LikedSongsControls = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-1 pb-4 md:px-6 lg:px-8">
      <LikedSongsActions />
      <LikedSongsFilter />
    </div>
  );
};

export default LikedSongsControls;
