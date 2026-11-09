"use client";
// libs
import { Trash2 } from "lucide-react";
// hooks
import useRemoveSongFromPlaylist from "../../hooks/useRemoveSongFromPlaylist";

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
    if (!songId) return;

    removeSong({ playlistId, songId });
  };

  return (
    <button
      type="button"
      onClick={handleRemove}
      aria-label="Remove from playlist"
      className="text-muted-foreground flex cursor-pointer justify-center p-1.5 opacity-100 transition hover:text-red-500 focus-visible:opacity-100 md:p-0 md:opacity-0 md:group-hover:opacity-100"
    >
      <Trash2 className="size-4" />
    </button>
  );
};

export default RemoveSongButton;
