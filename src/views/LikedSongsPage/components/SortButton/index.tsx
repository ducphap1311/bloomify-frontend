// libs
import { ArrowDownUp } from "lucide-react";

const SortButton = () => {
  return (
    <div className="text-muted-foreground hover:text-foreground flex cursor-pointer items-center gap-1.5 text-sm">
      <ArrowDownUp className="size-5" />
    </div>
  );
};

export default SortButton;
