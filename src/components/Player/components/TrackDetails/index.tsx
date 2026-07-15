"use client";
// libs
import Image from "next/image";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const TrackDetails = () => {
  const { currentTrack } = usePlayer();

  return (
    <>
      {currentTrack?.thumbnail ? (
        <Image
          src={currentTrack.thumbnail}
          alt={currentTrack.title}
          width={96}
          height={96}
          className="size-12 shrink-0 rounded-full object-cover"
        />
      ) : (
        <div className="bg-muted size-12 shrink-0 rounded-md" />
      )}
      <div className="flex min-w-0 flex-col">
        <span className="text-foreground truncate text-sm font-semibold">
          {currentTrack?.title ?? null}
        </span>
        <span className="text-muted-foreground truncate text-xs tracking-wide">
          {currentTrack?.author ?? ""}
        </span>
      </div>
    </>
  );
};

export default TrackDetails;
