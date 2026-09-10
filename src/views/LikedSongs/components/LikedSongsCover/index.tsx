// libs
import { Heart } from "lucide-react";

const LikedSongsCover = () => {
  return (
    <div className="bg-brand-gradient flex size-32 shrink-0 items-center justify-center rounded-xl shadow-lg sm:size-40 lg:size-48">
      <Heart className="size-14 fill-white text-white sm:size-16 lg:size-20" />
    </div>
  );
};

export default LikedSongsCover;
