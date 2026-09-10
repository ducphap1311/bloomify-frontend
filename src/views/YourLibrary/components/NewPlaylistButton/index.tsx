// libs
import { Plus } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import CreatePlaylistDialog from "@/components/CreatePlaylistDialog";

const NewPlaylistButton = () => {
  return (
    <CreatePlaylistDialog>
      <DialogTrigger className="bg-brand-gradient flex h-9 shrink-0 cursor-pointer items-center gap-2 self-end rounded-full px-4 text-sm font-medium text-white transition hover:brightness-110 active:scale-95">
        <Plus className="size-4" />
        New playlist
      </DialogTrigger>
    </CreatePlaylistDialog>
  );
};

export default NewPlaylistButton;
