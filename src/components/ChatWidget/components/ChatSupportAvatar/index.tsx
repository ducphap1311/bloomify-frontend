// others
import { cn } from "@/lib/utils";

const SIZE_CLASSES = {
  sm: "size-7 text-xs",
  md: "size-9 text-sm",
  lg: "size-12 text-lg"
} as const;

const TONE_CLASSES = {
  brand: "bg-brand-gradient",
  onBrand: "bg-white/20"
} as const;

const ChatSupportAvatar = ({
  size = "md",
  tone = "brand",
  isOnline,
  className
}: {
  size?: keyof typeof SIZE_CLASSES;
  tone?: keyof typeof TONE_CLASSES;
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
      B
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
