"use client";
// libs
import { useEffect, useRef } from "react";

const useInfiniteScroll = (
  onLoadMore: () => void,
  enabled: boolean,
  options?: {
    root?: React.RefObject<HTMLElement | null>;
    rootMargin?: string;
  }
) => {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const onLoadMoreRef = useRef(onLoadMore);

  useEffect(() => {
    onLoadMoreRef.current = onLoadMore;
  }, [onLoadMore]);

  const root = options?.root;
  const rootMargin = options?.rootMargin ?? "200px";

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !enabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) onLoadMoreRef.current();
      },
      { root: root?.current ?? null, rootMargin }
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [enabled, root, rootMargin]);

  return sentinelRef;
};

export default useInfiniteScroll;
