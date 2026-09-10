"use client";
// libs
import { Download } from "lucide-react";
// types
import type { ISong } from "@/types/common";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// others
import CONSTANTS from "@/constants";

const { SONG_WATCH_URL, DOWNLOAD_SERVICE_URL } = CONSTANTS;

const DownloadSongItem = ({ song }: { song: ISong | null }) => {
  if (!song || !SONG_WATCH_URL || !DOWNLOAD_SERVICE_URL) return null;

  const handleDownload = () => {
    const youtubeUrl = `${SONG_WATCH_URL}${song.videoId}`;
    const target = `${DOWNLOAD_SERVICE_URL}${encodeURIComponent(youtubeUrl)}`;

    window.open(target, "_blank", "noopener,noreferrer");
  };

  return (
    <DropdownMenuItem
      onClick={handleDownload}
      className="cursor-pointer gap-2 px-2 py-2 font-medium"
    >
      <Download className="size-4" />
      Download
    </DropdownMenuItem>
  );
};

export default DownloadSongItem;
