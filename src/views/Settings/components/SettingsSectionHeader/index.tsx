// libs
import type { LucideIcon } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const SettingsSectionHeader = ({
  icon: Icon,
  title,
  description,
  iconClass = "bg-blue-500/10 text-blue-600"
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  iconClass?: string;
}) => (
  <div className="flex items-center gap-3 border-b p-4 md:gap-4 md:p-5">
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full",
        iconClass
      )}
    >
      <Icon className="size-5" />
    </span>
    <div className="flex flex-col">
      <h2 className="font-semibold">{title}</h2>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  </div>
);

export default SettingsSectionHeader;
