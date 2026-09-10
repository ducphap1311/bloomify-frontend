"use client";
// hooks
import { useLikedSongs } from "@/hooks";

const LikedSongsInfo = () => {
  const { data: songs } = useLikedSongs();

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <span className="text-muted-foreground text-xs font-semibold tracking-wide">
        PLAYLIST
      </span>
      <h1 className="text-foreground text-2xl font-bold sm:text-3xl lg:text-5xl">
        Liked Songs
      </h1>
      <span className="text-muted-foreground text-sm">
        <b className="text-foreground">{songs?.length || 0} tracks</b> - Your
        personal collection
      </span>
    </div>
  );
};

export default LikedSongsInfo;
