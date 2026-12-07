// libs
import { Pencil } from "lucide-react";
// components
import { DialogTrigger } from "@/components/ui/dialog";

const RenamePlaylistTrigger = () => (
  <DialogTrigger
    aria-label="Rename playlist"
    className="text-muted-foreground hover:text-foreground cursor-pointer transition"
  >
    <Pencil className="size-5" />
  </DialogTrigger>
);

export default RenamePlaylistTrigger;
