// libs
import { SkipBack } from "lucide-react";

const SkipBackButton = () => {
  return (
    <button className="text-muted-foreground hover:text-foreground cursor-pointer">
      <SkipBack className="size-5" />
    </button>
  );
};

export default SkipBackButton;
