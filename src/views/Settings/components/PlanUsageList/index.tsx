// dataSources
import { FREE_LIMITS } from "@/dataSources/Pricing";
// components
import PlanUsageRow from "../PlanUsageRow";

const PlanUsageList = ({
  playlistCount,
  likedSongCount
}: {
  playlistCount: number;
  likedSongCount: number;
}) => (
  <>
    <PlanUsageRow
      label="Playlists"
      used={playlistCount}
      limit={FREE_LIMITS.PLAYLISTS}
    />
    <PlanUsageRow
      label="Liked songs"
      used={likedSongCount}
      limit={FREE_LIMITS.LIKED_SONGS}
    />
  </>
);

export default PlanUsageList;
