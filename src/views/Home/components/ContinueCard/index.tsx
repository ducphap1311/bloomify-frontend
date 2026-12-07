"use client";
// libs
import Link from "next/link";
import { Heart, Music } from "lucide-react";
// components
import NowPlayingBars from "@/components/NowPlayingBars";
// hooks
import { useQueuePlayback } from "@/hooks";
// others
import { cn } from "@/lib/utils";

const ContinueCard = ({
  href,
  queueId,
  title,
  subtitle,
  gradient,
  isLiked = false
}: {
  href: string;
  queueId: string;
  title: string;
  subtitle: string;
  gradient: string;
  isLiked?: boolean;
}) => {
  const Icon = isLiked ? Heart : Music;
  const { isActive, isPlaying } = useQueuePlayback(queueId);

  return (
    <Link
      href={href}
      className="bg-card hover:bg-muted/50 flex items-center gap-4 rounded-xl border p-4 transition"
    >
      <div
        className={cn(
          "relative flex size-16 shrink-0 items-center justify-center rounded-lg bg-linear-to-br",
          gradient
        )}
      >
        <Icon
          className={cn("size-7 text-white/90", isLiked && "fill-current")}
        />
        {isActive && (
          <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/40">
            <NowPlayingBars paused={!isPlaying} />
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={cn("truncate font-semibold", isActive && "text-blue-600")}
        >
          {title}
          {isActive && (
            <span className="sr-only">
              {isPlaying ? ", now playing" : ", paused"}
            </span>
          )}
        </span>
        <span className="text-muted-foreground truncate text-sm">
          {subtitle}
        </span>
      </div>
    </Link>
  );
};

export default ContinueCard;
