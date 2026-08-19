// libs
import { ListMusic } from "lucide-react";

const PlaylistEmpty = () => (
  <div className="flex flex-col items-center gap-3 px-4 pt-5 pb-10 text-center">
    <div className="bg-muted flex size-14 items-center justify-center rounded-full">
      <ListMusic className="text-muted-foreground size-6" />
    </div>
    <div className="space-y-1">
      <p className="text-sm font-medium">This playlist is empty</p>
      <p className="text-muted-foreground text-xs">
        Add songs from search to get started
      </p>
    </div>
  </div>
);

export default PlaylistEmpty;
