// libs
import { SkipForward } from "lucide-react";

const SkipForwardButton = () => {
  return (
    <button className="text-muted-foreground hover:text-foreground cursor-pointer">
      <SkipForward className="size-5" />
    </button>
  );
};

export default SkipForwardButton;
