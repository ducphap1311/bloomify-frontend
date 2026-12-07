"use client";
// components
import CustomConfirmDialog from "@/components/CustomConfirmDialog";
// hooks
import { useDeletePlaylist } from "@/hooks";

const DeletePlaylistDialog = ({
  open,
  onOpenChange,
  trigger,
  playlistId,
  playlistName,
  onDeleted
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: React.ReactNode;
  playlistId: string;
  playlistName: string;
  onDeleted?: () => void;
}) => {
  const { mutate: deletePlaylist, isPending } = useDeletePlaylist();

  const handleDelete = () => {
    deletePlaylist(playlistId, {
      onSuccess: () => {
        onOpenChange(false);
        onDeleted?.();
      }
    });
  };

  return (
    <CustomConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      trigger={trigger}
      title={<>Delete &ldquo;{playlistName}&rdquo;?</>}
      description="This playlist will be permanently deleted."
      confirmLabel="Delete"
      isPending={isPending}
      onConfirm={handleDelete}
    />
  );
};

export default DeletePlaylistDialog;
