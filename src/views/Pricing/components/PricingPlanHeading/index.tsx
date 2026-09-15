// libs
import { Sparkles } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const PricingPlanHeading = ({
  name,
  tagline,
  isFeatured
}: {
  name: string;
  tagline: string;
  isFeatured?: boolean;
}) => (
  <div className="flex flex-col gap-1">
    <span
      className={cn(
        "flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase",
        isFeatured ? "text-blue-600" : "text-muted-foreground"
      )}
    >
      {isFeatured && <Sparkles className="size-3.5" />}
      {name}
    </span>
    <p className="text-muted-foreground text-sm">{tagline}</p>
  </div>
);

export default PricingPlanHeading;
