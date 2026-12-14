"use client";
// libs
import { SubmitEvent, useState } from "react";
import { useRouter } from "next/navigation";
// types
import type { IPlaylist } from "@/types/common";
// components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DialogClose } from "@/components/ui/dialog";
// hooks
import { useCreatePlaylist } from "@/hooks";
// others
import { isPlanLimitError } from "@/lib/errors";
import { getPlaylistPath } from "@/lib/playlistPath";

const CreatePlaylistForm = ({
  onClose,
  onCreated
}: {
  onClose: () => void;
  onCreated?: (playlist: IPlaylist) => void;
}) => {
  const [name, setName] = useState("");
  const router = useRouter();
  const { mutate, isPending } = useCreatePlaylist();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) return;

    mutate(
      { name: name.trim() },
      {
        onSuccess: ({ data }) => {
          setName("");
          onClose();

          onCreated?.(data.playlist);
          router.push(getPlaylistPath(data.playlist));
        },
        onError: (error) => {
          if (isPlanLimitError(error)) onClose();
        }
      }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-col gap-2">
        <label htmlFor="playlist-name" className="text-sm font-medium">
          Playlist name
        </label>
        <Input
          id="playlist-name"
          placeholder="e.g. Sunday morning"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
          className="h-10"
        />
      </div>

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
          type="submit"
          loading={isPending}
          disabled={!name.trim() || isPending}
          className="cursor-pointer bg-blue-600 text-white hover:bg-blue-600/90"
        >
          Create
        </Button>
      </div>
    </form>
  );
};

export default CreatePlaylistForm;
