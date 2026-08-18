// components
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
// others
import { cn } from "@/lib/utils";

const PlaylistOption = ({
  name,
  gradient,
  onSelect
}: {
  name: string;
  gradient: string;
  onSelect: () => void;
}) => (
  <DropdownMenuItem onClick={onSelect} className="cursor-pointer gap-3 px-2">
    <span className={cn("size-6 shrink-0 rounded bg-linear-to-br", gradient)} />
    <span className="truncate">{name}</span>
  </DropdownMenuItem>
);

export default PlaylistOption;
