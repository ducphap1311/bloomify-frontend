// others
import { LIKED_SONGS } from "@/mocks/likedSongs";

const LikedSongsInfo = () => {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-muted-foreground text-xs font-semibold tracking-wide">
        PLAYLIST
      </span>
      <h1 className="text-foreground text-5xl font-bold">Liked Songs</h1>
      <span className="text-muted-foreground text-sm">
        <b className="text-foreground">{LIKED_SONGS.length} tracks</b> - Your
        personal collection
      </span>
    </div>
  );
};

export default LikedSongsInfo;
