"use client";
// libs
import { useState } from "react";
import { useRouter } from "next/navigation";
// components
import CustomConfirmDialog from "@/components/CustomConfirmDialog";
import DeletePlaylistTrigger from "../DeletePlaylistTrigger";
// hooks
import useDeletePlaylist from "../../hooks/useDeletePlaylist";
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
  const { mutate: deletePlaylist, isPending } = useDeletePlaylist();

  const handleDelete = () => {
    deletePlaylist(playlistId, {
      onSuccess: () => {
        setOpen(false);
        router.replace(LIBRARY);
      }
    });
  };

  return (
    <CustomConfirmDialog
      open={open}
      onOpenChange={setOpen}
      trigger={<DeletePlaylistTrigger />}
      title={<>Delete &ldquo;{playlistName}&rdquo;?</>}
      description="This playlist will be permanently deleted."
      confirmLabel="Delete"
      isPending={isPending}
      onConfirm={handleDelete}
    />
  );
};

export default DeletePlaylistButton;
