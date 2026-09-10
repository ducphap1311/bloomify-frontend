// components
import SongRowSkeleton from "@/views/LikedSongs/components/SongRowSkeleton";

const SongRowSkeletonList = ({
  count = 3,
  className
}: {
  count?: number;
  className?: string;
}) => {
  const rows = Array.from({ length: count }, (_, index) => (
    <SongRowSkeleton key={index} />
  ));

  return className ? <div className={className}>{rows}</div> : <>{rows}</>;
};

export default SongRowSkeletonList;
