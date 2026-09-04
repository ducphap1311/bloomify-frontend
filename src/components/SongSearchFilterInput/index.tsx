// libs
import { Search } from "lucide-react";
// components
import { Input } from "../ui/input";
// others
import { cn } from "@/lib/utils";

const SongSearchFilterInput = ({
  value,
  onChange,
  placeholder,
  className
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) => {
  return (
    <div className={cn("relative w-56", className)}>
      <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-9 w-full pl-9"
      />
    </div>
  );
};

export default SongSearchFilterInput;
