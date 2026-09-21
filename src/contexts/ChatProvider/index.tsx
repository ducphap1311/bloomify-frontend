"use client";
// libs
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState
} from "react";
// types
import type { TChatConnectionStatus } from "@/types/Chat";
import type { SetState } from "@/types/common";
// dataSources
import {
  CHAT_PREVIEW_CONNECTION_STATUS,
  CHAT_PREVIEW_TYPING
} from "@/dataSources/Chat/preview";

interface IChatContextValue {
  isChatOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  setChatOpen: SetState<boolean>;
  messageDraft: string;
  setMessageDraft: SetState<string>;
  isAdminTyping: boolean;
  connectionStatus: TChatConnectionStatus;
}

const ChatContext = createContext<IChatContextValue | null>(null);

export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
  const [isChatOpen, setChatOpen] = useState<boolean>(false);
  const [messageDraft, setMessageDraft] = useState<string>("");
  const [isAdminTyping] = useState<boolean>(CHAT_PREVIEW_TYPING);
  const [connectionStatus] = useState<TChatConnectionStatus>(
    CHAT_PREVIEW_CONNECTION_STATUS
  );

  const openChat = useCallback(() => setChatOpen(true), []);
  const closeChat = useCallback(() => setChatOpen(false), []);

  const contextValue = useMemo(
    () => ({
      isChatOpen,
      openChat,
      closeChat,
      setChatOpen,
      messageDraft,
      setMessageDraft,
      isAdminTyping,
      connectionStatus
    }),
    [
      isChatOpen,
      openChat,
      closeChat,
      messageDraft,
      isAdminTyping,
      connectionStatus
    ]
  );

  return (
    <ChatContext.Provider value={contextValue}>{children}</ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within ChatProvider");
  }

  return context;
};
