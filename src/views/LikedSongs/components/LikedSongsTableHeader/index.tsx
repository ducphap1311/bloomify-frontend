// libs
import { Clock } from "lucide-react";

const LikedSongsTableHeader = () => {
  return (
    <div className="text-muted-foreground hidden grid-cols-[2rem_minmax(0,2fr)_minmax(0,1fr)_2.5rem_5rem] items-center gap-4 border-b px-4 py-2 text-xs font-medium tracking-wide md:grid">
      <span>#</span>
      <span>Title</span>
      <span>Date added</span>
      <span />
      <span className="flex justify-end">
        <Clock className="size-4" />
      </span>
    </div>
  );
};

export default LikedSongsTableHeader;
