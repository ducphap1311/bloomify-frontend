// libs
import { Heart } from "lucide-react";

const LikedSongsCover = () => {
  return (
    <div className="bg-brand-gradient flex size-48 shrink-0 items-center justify-center rounded-xl shadow-lg">
      <Heart className="size-20 fill-white text-white" />
    </div>
  );
};

export default LikedSongsCover;
