"use client";
// libs
import Image from "next/image";
// components
import NowPlayingBars from "@/components/NowPlayingBars";
// hooks
import { usePlayer } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const TrackThumbnail = () => {
  const { currentTrack, isPlaying } = usePlayer();

  return currentTrack?.thumbnail ? (
    <div className="relative size-10 shrink-0 md:size-12">
      <Image
        src={currentTrack.thumbnail}
        alt={currentTrack.title}
        width={96}
        height={96}
        className={cn(
          "size-10 shrink-0 animate-[spin-disc_8s_linear_infinite] rounded-full object-cover md:size-12",
          !isPlaying && "paused"
        )}
      />
      {isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40">
          <NowPlayingBars />
        </div>
      )}
    </div>
  ) : (
    <div className="bg-muted size-10 shrink-0 rounded-md md:size-12" />
  );
};

export default TrackThumbnail;
