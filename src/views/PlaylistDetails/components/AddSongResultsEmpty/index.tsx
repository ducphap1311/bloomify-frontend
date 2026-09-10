// libs
import type { LucideIcon } from "lucide-react";

const AddSongResultsEmpty = ({
  icon: Icon,
  title,
  description,
  className
}: {
  icon: LucideIcon;
  title: React.ReactNode;
  description: string;
  className?: string;
}) => {
  return (
    <div className={className}>
      <div className="bg-muted flex size-12 items-center justify-center rounded-full">
        <Icon className="text-muted-foreground size-5" />
      </div>
      <p className="mt-3 text-sm font-medium">{title}</p>
      <p className="text-muted-foreground text-xs">{description}</p>
    </div>
  );
};

export default AddSongResultsEmpty;
