"use client";
// components
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
// others
import { cn } from "@/lib/utils";

const SIZES = {
  md: "sm:max-w-md",
  lg: "sm:max-w-lg"
} as const;

const BaseDialog = ({
  open,
  onOpenChange,
  trigger,
  beforeHeader,
  icon,
  title,
  description,
  children,
  size = "md",
  centered = false,
  className
}: {
  open?: boolean;
  onOpenChange?: React.ComponentProps<typeof Dialog>["onOpenChange"];
  trigger?: React.ReactNode;
  beforeHeader?: React.ReactNode;
  icon?: React.ReactNode;
  title: React.ReactNode;
  description: React.ReactNode;
  children?: React.ReactNode;
  size?: keyof typeof SIZES;
  centered?: boolean;
  className?: string;
}) => {
  const header = (
    <DialogHeader
      className={cn("gap-1.5", centered && "items-center text-center")}
    >
      <DialogTitle className="text-xl font-medium">{title}</DialogTitle>
      <DialogDescription>{description}</DialogDescription>
    </DialogHeader>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger}
      <DialogContent className={cn("gap-4 p-6", SIZES[size], className)}>
        {beforeHeader}
        {icon ? (
          <div className="flex items-start gap-3">
            {icon}
            <div className="min-w-0 flex-1">{header}</div>
          </div>
        ) : (
          header
        )}
        {children}
      </DialogContent>
    </Dialog>
  );
};

export default BaseDialog;
