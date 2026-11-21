"use client";
// libs
import { useEffect, useState } from "react";

const MIN_CHARS_PER_FRAME = 1;
const CATCH_UP_FRAMES = 30;

const useSmoothText = (text: string, isStreaming: boolean) => {
  const [visibleLength, setVisibleLength] = useState<number>(() =>
    isStreaming ? 0 : text.length
  );
  const targetLength = text.length;

  useEffect(() => {
    if (visibleLength >= targetLength) return;

    const frameId = requestAnimationFrame(() => {
      const backlog = targetLength - visibleLength;

      setVisibleLength(
        visibleLength +
          Math.max(MIN_CHARS_PER_FRAME, Math.ceil(backlog / CATCH_UP_FRAMES))
      );
    });

    return () => cancelAnimationFrame(frameId);
  }, [visibleLength, targetLength]);

  return {
    visibleText: text.slice(0, Math.min(visibleLength, targetLength)),
    isRevealing: visibleLength < targetLength
  };
};

export default useSmoothText;
