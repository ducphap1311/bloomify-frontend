"use client";
// libs
import { Search } from "lucide-react";
// hooks
import { useSearchFocus } from "@/contexts/SearchFocusProvider";

const SearchButton = () => {
  const { focusSearch } = useSearchFocus();

  return (
    <button
      onClick={focusSearch}
      className="text-muted-foreground hover:bg-muted hover:text-foreground flex w-full cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition"
    >
      <Search className="size-5 shrink-0" />
      <span className="truncate">Search</span>
    </button>
  );
};

export default SearchButton;
