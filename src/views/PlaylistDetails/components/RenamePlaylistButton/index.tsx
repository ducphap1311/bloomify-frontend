"use client";
// libs
import { useState } from "react";
// components
import RenamePlaylistDialog from "@/components/RenamePlaylistDialog";
import RenamePlaylistTrigger from "../RenamePlaylistTrigger";

const RenamePlaylistButton = ({
  playlistId,
  playlistName
}: {
  playlistId: string;
  playlistName: string;
}) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <RenamePlaylistDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<RenamePlaylistTrigger />}
      playlistId={playlistId}
      playlistName={playlistName}
    />
  );
};

export default RenamePlaylistButton;
