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

const AUTH_ERROR = {
  TOKEN_EXPIRED: "TOKEN_EXPIRED",
  UNAUTHENTICATED: "UNAUTHENTICATED"
} as const;

const SERVER_EVENT = {
  MESSAGE_NEW: "message:new",
  MESSAGE_READ: "message:read",
  TYPING: "typing",
  PRESENCE: "presence"
} as const;

const CLIENT_EVENT = { TYPING: "typing" } as const;

const RECONNECT_DELAY_MIN_MS = 1_000;
const RECONNECT_DELAY_MAX_MS = 30_000;

const getSocketUrl = () =>
  new URL(process.env.NEXT_PUBLIC_API_URL ?? "", window.location.origin)
    .origin + NAMESPACE;

const listeners = new Set<(event: TChatEvent) => void>();
const emit = (event: TChatEvent) =>
  listeners.forEach((listener) => listener(event));

let socket: Socket | null = null;
let generation = 0;
let retryTimer: ReturnType<typeof setTimeout> | null = null;
let retryAttempts = 0;

const signOut = () => {
  removeAccessToken();
  notifyUnauthorized();
};

const clearRetry = () => {
  if (retryTimer) clearTimeout(retryTimer);
  retryTimer = null;
};

// socket.io stops retrying once the server refuses the handshake, so retry by hand.
const scheduleReconnect = (instance: Socket) => {
  clearRetry();

  const delay = Math.min(
    RECONNECT_DELAY_MIN_MS * 2 ** retryAttempts++,
    RECONNECT_DELAY_MAX_MS
  );

  retryTimer = setTimeout(() => {
    retryTimer = null;
    instance.connect();
  }, delay);
};

const refreshAndReconnect = (instance: Socket) => {
  refreshAccessToken()
    .then(() => {
      if (instance === socket) instance.connect();
    })
    .catch(signOut);
};

const handleOffline = () => {
  emit({ type: "connection", status: "offline" });
};

const handleOnline = () => {
  if (socket?.connected) {
    emit({ type: "connection", status: "connected" });
    return;
  }

  emit({ type: "connection", status: "reconnecting" });

  if (socket?.active) socket.disconnect().connect();
};

const attachSocketEvents = (instance: Socket) => {
  instance.on("connect", () => {
    clearRetry();
    retryAttempts = 0;
    emit({ type: "connection", status: "connected" });
    emit({ type: "realtime", isConnected: true });
  });

  instance.on("disconnect", (reason) => {
    emit({ type: "realtime", isConnected: false });

    // The server only kicks when the handshake token expires (right after `auth:expired`).
    // The token is usually refreshed by then; if not, the handshake fails with TOKEN_EXPIRED.
    if (reason === "io server disconnect") instance.connect();
  });

  instance.on("connect_error", (error: Error) => {
    emit({ type: "realtime", isConnected: false });

    // Still active means a network-level failure that socket.io retries itself.
    if (instance.active) return;

    if (error.message === AUTH_ERROR.TOKEN_EXPIRED) {
      refreshAndReconnect(instance);
      return;
    }

    if (error.message === AUTH_ERROR.UNAUTHENTICATED) {
      signOut();
      return;
    }

    // SERVICE_UNAVAILABLE (or anything unexpected) is transient: retry with backoff.
    scheduleReconnect(instance);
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
        reconnectionDelay: RECONNECT_DELAY_MIN_MS,
        reconnectionDelayMax: RECONNECT_DELAY_MAX_MS
      });
      attachSocketEvents(socket);
    });
  },

  disconnect: () => {
    generation++;
    window.removeEventListener("online", handleOnline);
    window.removeEventListener("offline", handleOffline);
    clearRetry();
    retryAttempts = 0;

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
    socket?.volatile.emit(CLIENT_EVENT.TYPING, { isTyping });
  }
});
