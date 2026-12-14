"use client";
// libs
import Link from "next/link";
import { ListMusic, Loader2, Pause, Play } from "lucide-react";
// types
import type { IAssistantAction } from "@/types/Assistant";
// dataSources
import { getAssistantActionSummary } from "@/dataSources/Assistant";
// hooks
import { usePlayPlaylist } from "@/hooks";
// others
import { getPlaylistPath } from "@/lib/playlistPath";

const AssistantPlaylistCard = ({ action }: { action: IAssistantAction }) => {
  const { togglePlaylist, isLoading, isPlaylistPlaying } = usePlayPlaylist(
    action.playlistId
  );

  const renderPlayIcon = () => {
    if (isLoading) {
      return (
        <span className="flex animate-spin motion-reduce:animate-none">
          <Loader2 className="size-4" />
        </span>
      );
    }
    if (isPlaylistPlaying) return <Pause className="size-4 fill-current" />;

    return <Play className="size-4 fill-current" />;
  };

  return (
    <div className="bg-background flex w-64 max-w-full items-center gap-2 rounded-xl border p-2">
      <Link
        href={getPlaylistPath({ _id: action.playlistId, name: action.name })}
        className="group flex min-w-0 flex-1 items-center gap-2.5"
      >
        <span className="bg-brand-gradient flex size-10 shrink-0 items-center justify-center rounded-lg text-white">
          <ListMusic aria-hidden className="size-5" />
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="truncate text-sm font-semibold group-hover:underline">
            {action.name}
          </span>
          <span className="text-muted-foreground truncate text-xs">
            {getAssistantActionSummary(action)}
          </span>
        </span>
      </Link>
      <button
        type="button"
        onClick={togglePlaylist}
        disabled={isLoading || action.songCount === 0}
        aria-label={`${isPlaylistPlaying ? "Pause" : "Play"} ${action.name}`}
        className="bg-brand-gradient flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition hover:scale-105 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {renderPlayIcon()}
      </button>
    </div>
  );
};

export default AssistantPlaylistCard;
