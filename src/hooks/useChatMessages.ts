"use client";
// libs
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
// contexts
import { useChat } from "@/contexts/ChatProvider";
// hooks
import useAuthStatus from "./useAuthStatus";
// dataSources
import { CHAT_PAGE_SIZE, CHAT_POLL_INTERVAL_MS } from "@/dataSources/Chat";
// others
import CONSTANTS from "@/constants";
import { keepInFlightMessages } from "@/services/chat/cache";
import { getChatTransport } from "@/services/chat/transport";

const { CHAT_MESSAGES } = CONSTANTS.ENDPOINTS;

const useChatMessages = () => {
  const queryClient = useQueryClient();
  const { isChatOpen, isRealtimeConnected } = useChat();
  const authStatus = useAuthStatus();

  const query = useInfiniteQuery({
    queryKey: [CHAT_MESSAGES],
    queryFn: async ({ pageParam, signal }) => {
      const page = await getChatTransport().fetchMessages(
        { before: pageParam, limit: CHAT_PAGE_SIZE },
        signal
      );

      if (pageParam !== undefined) return page;

      return {
        ...page,
        messages: keepInFlightMessages(queryClient, page.messages)
      };
    },
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.messages[0]?._id : undefined,
    enabled: isChatOpen && authStatus === "authenticated",
    staleTime: Infinity,
    refetchInterval: isRealtimeConnected ? false : CHAT_POLL_INTERVAL_MS,
    retry: false
  });

  const { data } = query;
  const messages = useMemo(
    () => data?.pages.toReversed().flatMap((page) => page.messages) ?? [],
    [data]
  );

  return {
    messages,
    isLoading: query.isLoading,
    isError: query.isLoadingError,
    error: query.error,
    refetch: query.refetch,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    isFetchingNextPage: query.isFetchingNextPage
  };
};

export default useChatMessages;
