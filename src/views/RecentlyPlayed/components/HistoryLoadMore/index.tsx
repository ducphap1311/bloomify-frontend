// components
import SongRowSkeleton from "@/views/LikedSongs/components/SongRowSkeleton";

const NEXT_PAGE_SKELETON_ROWS = 3;

const HistoryLoadMore = ({
  isFetchingNextPage,
  sentinelRef
}: {
  isFetchingNextPage: boolean;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}) => {
  return (
    <>
      {isFetchingNextPage
        ? Array.from({ length: NEXT_PAGE_SKELETON_ROWS }, (_, index) => (
            <SongRowSkeleton key={index} />
          ))
        : null}
      <div ref={sentinelRef} className="h-px" />
    </>
  );
};

export default HistoryLoadMore;
