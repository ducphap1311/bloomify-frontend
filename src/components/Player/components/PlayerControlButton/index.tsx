"use client";
// components
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger
} from "@/components/ui/tooltip";
// others
import { cn } from "@/lib/utils";

const PlayerControlButton = ({
  label,
  pressed,
  disabled,
  onClick,
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<"button">,
  "aria-label" | "aria-pressed" | "aria-disabled"
> & {
  label: string;
  pressed?: boolean;
}) => (
  <Tooltip>
    <TooltipTrigger
      render={<button type="button" />}
      aria-label={label}
      aria-pressed={pressed}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      className={cn(
        "cursor-pointer aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:scale-100",
        className
      )}
      {...props}
    >
      {children}
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>
);

export default PlayerControlButton;
