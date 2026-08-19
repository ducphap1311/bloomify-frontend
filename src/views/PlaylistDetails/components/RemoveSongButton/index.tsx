"use client";
// libs
import { Trash2 } from "lucide-react";
// hooks
import { useRemoveSongFromPlaylist } from "@/hooks";

const RemoveSongButton = ({
  playlistId,
  songId
}: {
  playlistId: string;
  songId: string | null;
}) => {
  const { mutate: removeSong } = useRemoveSongFromPlaylist();

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (songId) removeSong({ playlistId, songId });
  };

  return (
    <button
      onClick={handleRemove}
      title="Remove from playlist"
      className="text-muted-foreground flex cursor-pointer justify-center opacity-0 transition group-hover:opacity-100 hover:text-red-500"
    >
      <Trash2 className="size-4" />
    </button>
  );
};

export default RemoveSongButton;
