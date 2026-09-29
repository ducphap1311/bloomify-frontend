"use client";
// libs
import { useCallback, useEffect, useRef } from "react";
// dataSources
import { CHAT_TYPING_IDLE_MS } from "@/dataSources/Chat";
// others
import { getChatTransport } from "@/services/chat/transport";

/**
 * Báo cho phía bên kia biết mình đang gõ. Chỉ phát khi trạng thái ĐỔI, không
 * phát mỗi phím — nếu không thì mỗi câu là vài chục gói tin vô nghĩa.
 */
const useTypingSignal = () => {
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isTypingRef = useRef<boolean>(false);

  const emitTypingState = useCallback((isTyping: boolean) => {
    if (isTypingRef.current === isTyping) return;

    isTypingRef.current = isTyping;
    getChatTransport().sendTyping(isTyping);
  }, []);

  const stopTyping = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = null;
    emitTypingState(false);
  }, [emitTypingState]);

  const signalTyping = useCallback(() => {
    emitTypingState(true);

    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(
      () => emitTypingState(false),
      CHAT_TYPING_IDLE_MS
    );
  }, [emitTypingState]);

  useEffect(() => stopTyping, [stopTyping]);

  return { signalTyping, stopTyping };
};

export default useTypingSignal;
