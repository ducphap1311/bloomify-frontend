// components
import FavoriteHeart from "../../components/FavoriteHeart";
import TrackDetails from "../../components/TrackDetails";

const TrackInfo = () => {
  return (
    <div className="flex items-center gap-3">
      <TrackDetails />
      <FavoriteHeart />
    </div>
  );
};

export default TrackInfo;
