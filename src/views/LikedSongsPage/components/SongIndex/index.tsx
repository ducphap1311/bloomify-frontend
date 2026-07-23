// libs
import { Play } from "lucide-react";

const SongIndex = ({ index }: { index: number }) => {
  return (
    <span className="text-muted-foreground text-sm">
      <span className="group-hover:hidden">{index + 1}</span>
      <Play className="hidden size-4 fill-current group-hover:block" />
    </span>
  );
};

export default SongIndex;
