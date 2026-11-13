// libs
import { Plus } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";
import BaseDialog from "@/components/BaseDialog";
import AddLikedSongsPanel from "../AddLikedSongsPanel";

const AddSongDialog = () => (
  <BaseDialog
    size="lg"
    centered
    trigger={
      <DialogTrigger className="bg-brand-gradient flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium text-white transition hover:brightness-110 active:scale-95">
        <Plus className="size-4" />
        Add songs
      </DialogTrigger>
    }
    title="Add to Liked Songs"
    description="Search the catalog and save tracks you love."
  >
    <AddLikedSongsPanel />
  </BaseDialog>
);

export default AddSongDialog;
