// libs
import type { Socket } from "socket.io-client";
// types
import type {
  IChatMessage,
  IChatMessagesPage,
  IChatTransport,
  IChatUnreadAndPresence,
  TChatEvent
} from "@/types/Chat";
// others
import CONSTANTS from "@/constants";
import {
  getAccessToken,
  notifyUnauthorized,
  refreshAccessToken,
  removeAccessToken
} from "@/services/auth";
import axiosClient from "@/services/axios";

const { CHAT_MESSAGES, CHAT_UNREAD_AND_PRESENCE, MARK_CHAT_READ } =
  CONSTANTS.ENDPOINTS;

const NAMESPACE = "/chat";
const RECONNECT_GRACE_MS = 3000;

const AUTH_ERROR = {
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
  UNAUTHENTICATED: "UNAUTHENTICATED"
} as const;

const SERVER_EVENT = {
  MESSAGE_NEW: "message:new",
  MESSAGE_READ: "message:read",
  TYPING: "typing",
  PRESENCE: "presence",
  AUTH_EXPIRED: "auth:expired"
} as const;

const CLIENT_EVENT = { TYPING: "typing" } as const;

const getSocketUrl = () =>
  new URL(process.env.NEXT_PUBLIC_API_URL ?? "", window.location.origin)
    .origin + NAMESPACE;

const listeners = new Set<(event: TChatEvent) => void>();
const emit = (event: TChatEvent) =>
  listeners.forEach((listener) => listener(event));

let socket: Socket | null = null;
let generation = 0;
let reconnectGraceTimer: ReturnType<typeof setTimeout> | null = null;

const clearReconnectGrace = () => {
  if (reconnectGraceTimer) clearTimeout(reconnectGraceTimer);
  reconnectGraceTimer = null;
};

const signOut = () => {
  removeAccessToken();
  notifyUnauthorized();
};

const handleOffline = () => {
  clearReconnectGrace();
  emit({ type: "connection", status: "offline" });
};

const handleOnline = () => {
  emit({ type: "connection", status: "reconnecting" });
  clearReconnectGrace();
  reconnectGraceTimer = setTimeout(
    () => emit({ type: "connection", status: "connected" }),
    RECONNECT_GRACE_MS
  );
};

const attachSocketEvents = (instance: Socket) => {
  instance.on("connect", () => {
    clearReconnectGrace();
    emit({ type: "connection", status: "connected" });
    emit({ type: "realtime", isConnected: true });
  });

  instance.on("disconnect", () =>
    emit({ type: "realtime", isConnected: false })
  );

  instance.on("connect_error", (error: Error) => {
    emit({ type: "realtime", isConnected: false });

    if (error.message === AUTH_ERROR.TOKEN_EXPIRED) {
      refreshAccessToken().catch(signOut);
      return;
    }

    if (error.message === AUTH_ERROR.UNAUTHENTICATED) {
      instance.disconnect();
      signOut();
    }
  });

  instance.on(SERVER_EVENT.AUTH_EXPIRED, () => {
    refreshAccessToken()
      .then(() => instance.connect())
      .catch(signOut);
  });

  instance.on(SERVER_EVENT.MESSAGE_NEW, (message: IChatMessage) =>
    emit({ type: "message", message })
  );

  instance.on(SERVER_EVENT.TYPING, ({ isTyping }: { isTyping: boolean }) =>
    emit({ type: "typing", isTyping })
  );

  instance.on(
    SERVER_EVENT.MESSAGE_READ,
    ({
      lastReadMessageId,
      readAt
    }: {
      lastReadMessageId: string;
      readAt: string;
    }) => emit({ type: "read", lastReadMessageId, readAt })
  );

  instance.on(
    SERVER_EVENT.PRESENCE,
    ({ isAdminOnline }: { isAdminOnline: boolean }) =>
      emit({ type: "presence", isAdminOnline })
  );
};

export const createSocketChatTransport = (): IChatTransport => ({
  connect: () => {
    const thisGeneration = ++generation;

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    emit({
      type: "connection",
      status: navigator.onLine ? "connected" : "offline"
    });

    import("socket.io-client").then(({ io }) => {
      if (thisGeneration !== generation) return;

      socket = io(getSocketUrl(), {
        auth: (cb) => cb({ token: getAccessToken() }),
        withCredentials: true,
        reconnectionDelayMax: 30_000
      });
      attachSocketEvents(socket);
    });
  },

  disconnect: () => {
    generation++;
    clearReconnectGrace();
    window.removeEventListener("online", handleOnline);
    window.removeEventListener("offline", handleOffline);

    socket?.removeAllListeners();
    socket?.disconnect();
    socket = null;
  },

  subscribe: (listener) => {
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  },

  fetchUnreadAndPresence: async (signal) => {
    const { data } = await axiosClient.get<IChatUnreadAndPresence>(
      CHAT_UNREAD_AND_PRESENCE,
      { signal }
    );

    return data;
  },

  fetchMessages: async ({ before, limit }, signal) => {
    const { data } = await axiosClient.get<IChatMessagesPage>(CHAT_MESSAGES, {
      params: { before, limit },
      signal
    });

    return data;
  },

  sendMessage: async (input) => {
    const { data } = await axiosClient.post<IChatMessage>(CHAT_MESSAGES, input);

    return data;
  },

  markRead: async (lastMessageId) => {
    await axiosClient.post(MARK_CHAT_READ, { lastMessageId });
  },

  sendTyping: (isTyping) => {
    socket?.emit(CLIENT_EVENT.TYPING, { isTyping });
  }
});
