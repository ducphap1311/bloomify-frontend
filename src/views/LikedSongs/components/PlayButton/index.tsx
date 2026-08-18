"use client";
// components
import PlayQueueButton from "@/components/PlayQueueButton";
// hooks
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";
// others
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const PlayButton = () => {
  const { visibleSongs } = useLikedSongsFilter();

  return <PlayQueueButton songs={visibleSongs} queueId={LIKED_QUEUE_ID} />;
};

export default PlayButton;
