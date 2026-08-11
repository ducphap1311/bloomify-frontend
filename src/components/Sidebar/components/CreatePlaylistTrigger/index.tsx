// libs
import { Plus } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";

const CreatePlaylistTrigger = () => {
  return (
    <DialogTrigger className="text-muted-foreground hover:bg-muted hover:text-foreground flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition">
      <Plus className="size-5 shrink-0" />
      <span className="truncate">Create Playlist</span>
    </DialogTrigger>
  );
};

export default CreatePlaylistTrigger;
