// libs
import { Play } from "lucide-react";

const PlayButton = () => {
  return (
    <button className="flex size-14 items-center justify-center rounded-full bg-green-500 text-black transition hover:scale-105 hover:bg-green-400 active:scale-95">
      <Play className="size-6 fill-current" />
    </button>
  );
};

export default PlayButton;
