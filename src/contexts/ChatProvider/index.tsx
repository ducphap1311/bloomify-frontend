"use client";
// libs
import { useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
// types
import type { TChatConnectionStatus, TChatTab } from "@/types/Chat";
import type { SetState } from "@/types/common";
// dataSources
import { CHAT_TYPING_TIMEOUT_MS } from "@/dataSources/Chat";
// hooks
import useAuthStatus from "@/hooks/useAuthStatus";
// others
import CONSTANTS from "@/constants";
import {
  bumpUnreadCount,
  markOwnMessagesRead,
  setAdminPresence,
  upsertChatMessage
} from "@/services/chat/cache";
import { getChatTransport } from "@/services/chat/transport";

const { CHAT_MESSAGES, CHAT_UNREAD_AND_PRESENCE } = CONSTANTS.ENDPOINTS;

interface IChatContextValue {
  isChatOpen: boolean;
  openChat: () => void;
  closeChat: () => void;
  setChatOpen: SetState<boolean>;
  activeTab: TChatTab;
  setActiveTab: SetState<TChatTab>;
  messageDraft: string;
  setMessageDraft: SetState<string>;
  isAdminTyping: boolean;
  connectionStatus: TChatConnectionStatus;
  isRealtimeConnected: boolean;
}

const ChatContext = createContext<IChatContextValue | null>(null);

export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
  const queryClient = useQueryClient();
  const authStatus = useAuthStatus();
  const [isChatOpen, setChatOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TChatTab>("support");
  const [messageDraft, setMessageDraft] = useState<string>("");
  const [isAdminTyping, setIsAdminTyping] = useState<boolean>(false);
  const [connectionStatus, setConnectionStatus] =
    useState<TChatConnectionStatus>("connected");
  const [isRealtimeConnected, setIsRealtimeConnected] =
    useState<boolean>(false);
  const typingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openChat = useCallback(() => {
    setActiveTab("support");
    setChatOpen(true);
  }, []);
  const closeChat = useCallback(() => setChatOpen(false), []);

  useEffect(() => {
    if (authStatus !== "authenticated") return;

    const transport = getChatTransport();
    let wasRealtimeConnected = false;

    const unsubscribe = transport.subscribe((event) => {
      switch (event.type) {
        case "message": {
          upsertChatMessage(queryClient, event.message);
          if (event.message.sender === "admin") bumpUnreadCount(queryClient);
          break;
        }

        case "typing": {
          setIsAdminTyping(event.isTyping);

          if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
          typingTimerRef.current = null;

          if (event.isTyping) {
            typingTimerRef.current = setTimeout(
              () => setIsAdminTyping(false),
              CHAT_TYPING_TIMEOUT_MS
            );
          }
          break;
        }

        case "read": {
          markOwnMessagesRead(
            queryClient,
            event.lastReadMessageId,
            event.readAt
          );
          break;
        }

        case "presence": {
          setAdminPresence(queryClient, event.isAdminOnline);
          break;
        }

        case "connection": {
          setConnectionStatus(event.status);
          break;
        }

        case "realtime": {
          setIsRealtimeConnected(event.isConnected);

          if (event.isConnected && !wasRealtimeConnected) {
            queryClient.invalidateQueries({ queryKey: [CHAT_MESSAGES] });
            queryClient.invalidateQueries({
              queryKey: [CHAT_UNREAD_AND_PRESENCE]
            });
          }

          wasRealtimeConnected = event.isConnected;
          break;
        }
      }
    });

    transport.connect();

    return () => {
      unsubscribe();
      transport.disconnect();

      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    };
  }, [authStatus, queryClient]);

  const contextValue = useMemo(
    () => ({
      isChatOpen,
      openChat,
      closeChat,
      setChatOpen,
      activeTab,
      setActiveTab,
      messageDraft,
      setMessageDraft,
      isAdminTyping,
      connectionStatus,
      isRealtimeConnected
    }),
    [
      isChatOpen,
      openChat,
      closeChat,
      activeTab,
      messageDraft,
      isAdminTyping,
      connectionStatus,
      isRealtimeConnected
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
