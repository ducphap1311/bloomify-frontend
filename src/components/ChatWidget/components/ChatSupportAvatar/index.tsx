// libs
import { Flower } from "lucide-react";
// types
import type { TChatTab } from "@/types/Chat";
// others
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "size-7 text-xs",
  md: "size-9 text-sm",
  lg: "size-12 text-lg"
} as const;

const ICON_SIZE_CLASSES = {
  sm: "size-3.5",
  md: "size-4.5",
  lg: "size-6"
} as const;

const TONE_CLASSES = {
  brand: "bg-brand-gradient",
  onBrand: "bg-white/20"
} as const;

const ChatSupportAvatar = ({
  size = "md",
  tone = "brand",
  variant = "support",
  isOnline,
  className
}: {
  size?: keyof typeof SIZE_CLASSES;
  tone?: keyof typeof TONE_CLASSES;
  variant?: TChatTab;
  isOnline?: boolean;
  className?: string;
}) => (
  <span className={cn("relative flex shrink-0", className)}>
    <span
      className={cn(
        "flex items-center justify-center rounded-full font-bold text-white",
        TONE_CLASSES[tone],
        SIZE_CLASSES[size]
      )}
    >
      {variant === "assistant" ? (
        <Flower aria-hidden className={ICON_SIZE_CLASSES[size]} />
      ) : (
        "B"
      )}
    </span>
    {isOnline !== undefined && (
      <span
        aria-hidden
        className={cn(
          "absolute right-0 bottom-0 size-3 rounded-full border-2 border-white",
          isOnline ? "bg-emerald-400" : "bg-slate-400"
        )}
      />
    )}
  </span>
);

export default ChatSupportAvatar;
