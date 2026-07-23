// libs
import { Shuffle } from "lucide-react";

const ShuffleButton = () => {
  return (
    <button className="text-muted-foreground hover:text-foreground cursor-pointer transition">
      <Shuffle className="size-5" />
    </button>
  );
};

export default ShuffleButton;
