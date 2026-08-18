"use client";
// components
import ShuffleQueueButton from "@/components/ShuffleQueueButton";
// hooks
import { useLikedSongsFilter } from "@/contexts/LikedSongFilterProvider";
// others
import CONSTANTS from "@/constants";

const { LIKED_QUEUE_ID } = CONSTANTS;

const ShuffleButton = () => {
  const { visibleSongs } = useLikedSongsFilter();

  return <ShuffleQueueButton songs={visibleSongs} queueId={LIKED_QUEUE_ID} />;
};

export default ShuffleButton;
