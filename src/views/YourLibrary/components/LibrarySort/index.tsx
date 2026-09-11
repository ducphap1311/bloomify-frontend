// libs
import { ChevronDown, ListFilter } from "lucide-react";
// types
import type { TLibrarySortKey } from "@/types/YourLibrary";
// dataSources
import { LIBRARY_SORT_OPTIONS } from "@/dataSources/YourLibrary";
// components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

const LibrarySort = ({
  sort,
  setSort
}: {
  sort: TLibrarySortKey;
  setSort: (s: TLibrarySortKey) => void;
}) => {
  const current = LIBRARY_SORT_OPTIONS.find((o) => o.key === sort)?.label;

  return (
    <div className="flex items-center gap-2">
      <ListFilter className="text-muted-foreground size-4" />
      <DropdownMenu>
        <DropdownMenuTrigger
          aria-label={`Sort by ${current}`}
          className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm"
        >
          {current}
          <ChevronDown className="size-4" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuRadioGroup
            value={sort}
            onValueChange={(v) => setSort(v as TLibrarySortKey)}
          >
            {LIBRARY_SORT_OPTIONS.map((o) => (
              <DropdownMenuRadioItem key={o.key} value={o.key}>
                {o.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default LibrarySort;
