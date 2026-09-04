"use client";
// libs
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
// components
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
// hooks
import { useDeletePlaylist } from "@/hooks";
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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        title="Delete playlist"
        className="text-muted-foreground cursor-pointer transition hover:text-red-500"
      >
        <Trash2 className="size-5" />
      </DialogTrigger>
      <DialogContent className="gap-4 p-6 sm:max-w-md">
        <DialogHeader className="gap-1.5">
          <DialogTitle className="text-xl font-medium">
            Delete &ldquo;{playlistName}&rdquo;?
          </DialogTitle>
          <DialogDescription>
            This playlist will be permanently deleted.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2 pt-1">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                className="cursor-pointer"
              />
            }
          >
            Cancel
          </DialogClose>
          <Button
            variant="destructive"
            loading={isPending}
            onClick={handleDelete}
            className="cursor-pointer"
          >
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeletePlaylistButton;
