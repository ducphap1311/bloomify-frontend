const LibraryGridSkeleton = () => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="bg-muted aspect-square animate-pulse rounded-xl"
        />
      ))}
    </div>
  );
};

export default LibraryGridSkeleton;
