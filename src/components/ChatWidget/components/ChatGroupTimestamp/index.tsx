// dataSources
import { CHAT_TIME_FORMATTER } from "@/dataSources/Chat";

const ChatGroupTimestamp = ({ isoDate }: { isoDate: string }) => (
  <time dateTime={isoDate} className="text-muted-foreground px-1 text-[11px]">
    {CHAT_TIME_FORMATTER.format(new Date(isoDate))}
  </time>
);

export default ChatGroupTimestamp;
