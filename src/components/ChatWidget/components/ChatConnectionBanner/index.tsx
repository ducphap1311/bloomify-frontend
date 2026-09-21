// libs
import { Loader2, WifiOff, type LucideIcon } from "lucide-react";
// types
import type { TChatConnectionStatus } from "@/types/Chat";

const CONNECTION_BANNERS: Record<
  Exclude<TChatConnectionStatus, "connected">,
  { icon: LucideIcon; iconClass: string; label: string; className: string }
> = {
  reconnecting: {
    icon: Loader2,
    iconClass: "size-3.5 animate-spin motion-reduce:animate-none",
    label: "Reconnecting…",
    className: "bg-amber-500/10 text-amber-700 dark:text-amber-400"
  },
  offline: {
    icon: WifiOff,
    iconClass: "size-3.5",
    label: "You're offline. Messages will send once you're back.",
    className: "bg-muted text-muted-foreground"
  }
};

const ChatConnectionBanner = ({
  connectionStatus
}: {
  connectionStatus: TChatConnectionStatus;
}) => {
  if (connectionStatus === "connected") return null;

  const {
    icon: Icon,
    iconClass,
    label,
    className
  } = CONNECTION_BANNERS[connectionStatus];

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-2 px-3 py-1.5 text-xs font-medium ${className}`}
    >
      <Icon className={iconClass} />
      {label}
    </div>
  );
};

export default ChatConnectionBanner;
