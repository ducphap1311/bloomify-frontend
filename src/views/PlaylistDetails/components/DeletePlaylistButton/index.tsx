"use client";
// libs
import { useState } from "react";
import { useRouter } from "next/navigation";
// components
import DeletePlaylistDialog from "@/components/DeletePlaylistDialog";
import DeletePlaylistTrigger from "../DeletePlaylistTrigger";
// others
import CONSTANTS from "@/constants";

const { LIBRARY } = CONSTANTS.ROUTES;

const DeletePlaylistButton = ({
  playlistId,
  playlistName
}: {
  playlistId: string;
  playlistName: string;
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const router = useRouter();

  return (
    <DeletePlaylistDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<DeletePlaylistTrigger />}
      playlistId={playlistId}
      playlistName={playlistName}
      onDeleted={() => router.replace(LIBRARY)}
    />
  );
};

export default DeletePlaylistButton;
