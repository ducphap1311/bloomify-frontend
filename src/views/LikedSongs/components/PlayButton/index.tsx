// libs
import { Play } from "lucide-react";

const PlayButton = () => {
  return (
    <button className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-blue-600 text-white transition hover:scale-105 hover:bg-blue-500 active:scale-95">
      <Play className="size-6 fill-current" />
    </button>
  );
};

export default PlayButton;
