"use client";
// libs
import Image from "next/image";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";
// others
import { cn } from "@/lib/utils";

const TrackThumbnail = () => {
  const { currentTrack, isPlaying } = usePlayer();

  return currentTrack?.thumbnail ? (
    <Image
      src={currentTrack.thumbnail}
      alt={currentTrack.title}
      width={96}
      height={96}
      className={cn(
        "size-12 shrink-0 animate-[spin-disc_8s_linear_infinite] rounded-full object-cover",
        !isPlaying && "paused"
      )}
    />
  ) : (
    <div className="bg-muted size-12 shrink-0 rounded-md" />
  );
};

export default TrackThumbnail;
