// libs
import { Search } from "lucide-react";
// components
import { Input } from "@/components/ui/input";

const SearchInput = () => {
  return (
    <div className="relative">
      <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2 outline-none" />
      <Input placeholder="Search in liked songs" className="h-9 w-56 pl-9" />
    </div>
  );
};

export default SearchInput;
