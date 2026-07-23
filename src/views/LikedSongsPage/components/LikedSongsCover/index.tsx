// libs
import { Heart } from "lucide-react";

const LikedSongsCover = () => {
  return (
    <div className="flex size-36 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-violet-600 shadow-lg">
      <Heart className="size-16 fill-white text-white" />
    </div>
  );
};

export default LikedSongsCover;
