"use client";
// libs
import Image from "next/image";
// types
import type { ISong } from "@/types/common";
// components
import AddToPlaylistMenu from "@/components/AddToPlaylistMenu";

const RecentRow = ({
  song,
  index,
  onPlay
}: {
  song: ISong;
  index: number;
  onPlay: () => void;
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Play ${song.title}`}
      onClick={onPlay}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget) return;
        if (e.key !== "Enter" && e.key !== " ") return;

        e.preventDefault();
        onPlay();
      }}
      className="hover:bg-muted focus-visible:ring-ring/50 group grid cursor-pointer grid-cols-[minmax(0,1fr)_2rem] items-center gap-3 rounded-md px-2 py-2 transition outline-none focus-visible:ring-3 md:grid-cols-[2rem_minmax(0,1fr)_4rem_2rem] md:gap-4 md:px-3"
    >
      <span className="text-muted-foreground hidden text-sm md:block">
        {index + 1}
      </span>
      <div className="flex min-w-0 items-center gap-3">
        <Image
          src={song.thumbnail}
          alt={song.title}
          width={80}
          height={80}
          className="size-10 shrink-0 rounded object-cover"
        />
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-medium">{song.title}</span>
          <span className="text-muted-foreground truncate text-xs">
            {song.author}
          </span>
        </div>
      </div>
      <span className="text-muted-foreground hidden text-right text-sm tabular-nums md:block">
        {song.duration}
      </span>
      <span className="flex justify-center opacity-100 transition focus-within:opacity-100 md:opacity-0 md:group-hover:opacity-100">
        <AddToPlaylistMenu song={song} />
      </span>
    </div>
  );
};

export default RecentRow;
