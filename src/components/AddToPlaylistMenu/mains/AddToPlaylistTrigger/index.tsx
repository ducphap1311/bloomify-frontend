// libs
import { MoreHorizontal } from "lucide-react";
// components
import { DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const AddToPlaylistTrigger = ({ disabled }: { disabled: boolean }) => (
  <DropdownMenuTrigger
    disabled={disabled}
    aria-label="More options"
    onClick={(e) => e.stopPropagation()}
    className="text-muted-foreground hover:text-foreground shrink-0 cursor-pointer rounded-full p-1 disabled:opacity-50"
  >
    <MoreHorizontal className="size-4" />
  </DropdownMenuTrigger>
);

export default AddToPlaylistTrigger;
