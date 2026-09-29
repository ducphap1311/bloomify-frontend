// types
import type { IChatTransport } from "@/types/Chat";
// others
import { createSocketChatTransport } from "./socketTransport";

let transport: IChatTransport | null = null;

export const getChatTransport = (): IChatTransport => {
  transport ??= createSocketChatTransport();

  return transport;
};
