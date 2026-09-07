// libs
import { Play } from "lucide-react";
// others
import { cn } from "@/lib/utils";

const QuickPickCard = ({
  title,
  subtitle,
  gradient
}: {
  title: string;
  subtitle: string;
  gradient: string;
}) => {
  return (
    <div className="group flex cursor-pointer flex-col gap-3">
      <div
        className={cn(
          "relative flex aspect-[16/10] items-end justify-between rounded-xl bg-linear-to-br p-4 transition group-hover:brightness-110",
          gradient
        )}
      >
        <span className="font-bold text-white">{title}</span>
        <span className="flex size-9 items-center justify-center rounded-full bg-blue-600 text-white opacity-0 shadow-lg transition group-hover:opacity-100">
          <Play className="size-4 fill-current" />
        </span>
      </div>
      <span className="text-muted-foreground text-sm">{subtitle}</span>
    </div>
  );
};

export default QuickPickCard;
