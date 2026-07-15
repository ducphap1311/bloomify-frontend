// components
import FavoriteHeart from "../../components/FavoriteHeart";

const TrackInfo = () => {
  return (
    <div className="flex items-center gap-3">
      <div className="bg-muted size-12 shrink-0 rounded-md" />
      <div className="flex min-w-0 flex-col">
        <span className="text-foreground truncate text-sm font-semibold">
          City of stars
        </span>
        <span className="text-muted-foreground truncate text-xs tracking-wide">
          Bloomify
        </span>
      </div>
      <FavoriteHeart />
    </div>
  );
};

export default TrackInfo;
