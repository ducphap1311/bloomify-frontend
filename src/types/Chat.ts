export type TChatSender = "user" | "admin";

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
  | { type: "connection"; status: TChatConnectionStatus };

export type TChatListItem =
  | { type: "date"; key: string; label: string }
  | {
      type: "group";
      key: string;
      sender: TChatSender;
      messages: IChatMessage[];
    };
