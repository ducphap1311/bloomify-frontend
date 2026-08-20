// libs
import { Search } from "lucide-react";
// components
import { Input } from "../ui/input";

const SongSearchFilterInput = ({
  value,
  onChange,
  placeholder
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) => {
  return (
    <div className="relative">
      <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-56 pl-9"
      />
    </div>
  );
};

export default SongSearchFilterInput;
