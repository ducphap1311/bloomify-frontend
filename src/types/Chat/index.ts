export type TChatSender = "user" | "admin";

export type TChatTab = "support" | "assistant";

export type TChatMessageStatus = "sending" | "sent" | "failed";

export interface IChatMessage {
  _id: string;
  sender: TChatSender;
  text: string;
  createdAt: string;
  readAt: string | null;
  clientId?: string;
  status?: TChatMessageStatus;
}

export interface IChatMessagesPage {
  messages: IChatMessage[];
  hasMore: boolean;
}

export interface IChatUnreadAndPresence {
  unreadCount: number;
  isAdminOnline: boolean;
}

export type TChatConnectionStatus = "connected" | "reconnecting" | "offline";

export type TChatEvent =
  | { type: "message"; message: IChatMessage }
  | { type: "typing"; isTyping: boolean }
  | { type: "read"; lastReadMessageId: string; readAt: string }
  | { type: "presence"; isAdminOnline: boolean }
  | { type: "connection"; status: TChatConnectionStatus }
  | { type: "realtime"; isConnected: boolean };

export type TChatListItem =
  | { type: "date"; key: string; label: string }
  | {
      type: "group";
      key: string;
      sender: TChatSender;
      messages: IChatMessage[];
    };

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

export interface ISendChatMessageInput {
  text: string;
  clientId: string;
}
