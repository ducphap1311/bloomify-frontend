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
  ariaLabel,
  className,
  autoFocus = false
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  autoFocus?: boolean;
}) => {
  return (
    <div className={cn("relative w-56", className)}>
      <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        autoFocus={autoFocus}
        className="h-9 w-full pl-9 focus-visible:ring-0"
      />
    </div>
  );
};

export default SongSearchFilterInput;
