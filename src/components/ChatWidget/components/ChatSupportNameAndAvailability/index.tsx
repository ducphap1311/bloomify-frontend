// components
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
// dataSources
import { CHAT_SUPPORT } from "@/dataSources/Chat";

const ChatSupportNameAndAvailability = ({
  isAdminOnline
}: {
  isAdminOnline: boolean;
}) => (
  <div className="flex min-w-0 flex-1 flex-col">
    <DialogTitle className="truncate text-base font-semibold">
      {CHAT_SUPPORT.name}
    </DialogTitle>
    <DialogDescription className="truncate text-xs text-white/80">
      {isAdminOnline ? "Online now" : CHAT_SUPPORT.tagline}
    </DialogDescription>
  </div>
);

export default ChatSupportNameAndAvailability;
