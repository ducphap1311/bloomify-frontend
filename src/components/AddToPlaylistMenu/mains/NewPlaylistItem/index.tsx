// libs
import { Plus } from "lucide-react";
// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";

const NewPlaylistItem = ({ onSelect }: { onSelect: () => void }) => (
  <DropdownMenuItem
    onClick={onSelect}
    className="cursor-pointer gap-2 py-2 font-medium text-blue-600 focus:text-blue-600"
  >
    <Plus className="size-4 stroke-blue-600" />
    New playlist
  </DropdownMenuItem>
);

export default NewPlaylistItem;
