// types
import type { ILibraryItem } from "@/types/YourLibrary";
// components
import LibraryCard from "../LibraryCard";

const LibraryGrid = ({
  items,
  isLoading
}: {
  items: ILibraryItem[];
  isLoading: boolean;
}) => {
  if (isLoading)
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

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-5">
      {items.map((item) => (
        <LibraryCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default LibraryGrid;
