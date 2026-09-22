// types
import type {
  IChatUnreadAndPresence,
  IChatMessage,
  IChatMessagesPage,
  TChatEvent
} from "@/types/Chat";

export interface IChatTransport {
  connect(): void;
  disconnect(): void;
  fetchUnreadAndPresence(signal?: AbortSignal): Promise<IChatUnreadAndPresence>;
  fetchMessages(
    params: { before?: string; limit: number },
    signal?: AbortSignal
  ): Promise<IChatMessagesPage>;
  sendMessage(input: { text: string; clientId: string }): Promise<IChatMessage>;
  markRead(lastMessageId: string): Promise<void>;
  sendTyping(isTyping: boolean): void;
  subscribe(listener: (event: TChatEvent) => void): () => void;
}

const noopTransport: IChatTransport = {
  connect: () => {},
  disconnect: () => {},
  fetchUnreadAndPresence: async () => ({
    unreadCount: 0,
    isAdminOnline: false
  }),
  fetchMessages: async () => ({ messages: [], hasMore: false }),
  sendMessage: async () => {
    throw new Error("Chat transport is not configured yet.");
  },
  markRead: async () => {},
  sendTyping: () => {},
  subscribe: () => () => {}
};

export const getChatTransport = (): IChatTransport => noopTransport;
