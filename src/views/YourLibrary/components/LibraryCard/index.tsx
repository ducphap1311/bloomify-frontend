"use client";
// libs
import Link from "next/link";
import { Heart, Music } from "lucide-react";
// types
import type { ILibraryItem } from "@/types/YourLibrary";
// components
import NowPlayingBars from "@/components/NowPlayingBars";
import PlaylistCardMenu from "../PlaylistCardMenu";
// hooks
import { useQueuePlayback } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const LibraryCard = ({ item }: { item: ILibraryItem }) => {
  const Icon = item.kind === "liked" ? Heart : Music;
  const { isActive, isPlaying } = useQueuePlayback(item.id);

  return (
    <div className="group relative">
      <Link href={item.href} className="flex cursor-pointer flex-col gap-3">
        <div
          className={cn(
            "relative flex aspect-square items-center justify-center rounded-xl bg-linear-to-br transition group-hover:brightness-105",
            item.gradient,
            isActive &&
              "ring-offset-background ring-2 ring-blue-600 ring-offset-2"
          )}
        >
          <Icon className="size-14 text-white/90" />
          {isActive && (
            <span className="absolute bottom-2 left-2 flex size-8 items-center justify-center rounded-full bg-black/50">
              <NowPlayingBars paused={!isPlaying} />
            </span>
          )}
        </div>
        <div className="flex flex-col">
          <span
            className={cn(
              "truncate font-semibold",
              isActive && "text-blue-600"
            )}
          >
            {item.title}
            {isActive && (
              <span className="sr-only">
                {isPlaying ? ", now playing" : ", paused"}
              </span>
            )}
          </span>
          <span className="text-muted-foreground truncate text-sm">
            {item.subtitle}
          </span>
        </div>
      </Link>
      {item.kind === "playlist" && (
        <PlaylistCardMenu playlistId={item.id} playlistName={item.title} />
      )}
    </div>
  );
};

export default LibraryCard;
