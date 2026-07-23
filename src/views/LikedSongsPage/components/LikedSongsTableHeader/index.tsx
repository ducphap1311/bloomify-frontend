// libs
import { Clock } from "lucide-react";

const LikedSongsTableHeader = () => {
  return (
    <div
      className={`text-muted-foreground grid grid-cols-[2rem_1fr_1fr_5rem] items-center gap-4 border-b px-4 py-2 text-xs font-medium tracking-wide`}
    >
      <span>#</span>
      <span>Title</span>
      <span>Date added</span>
      <span className="flex justify-end">
        <Clock className="size-4" />
      </span>
    </div>
  );
};

export default LikedSongsTableHeader;
