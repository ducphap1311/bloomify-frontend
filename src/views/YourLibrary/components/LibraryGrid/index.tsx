// types
import type { ILibraryItem } from "@/types/YourLibrary";
// components
import LibraryCard from "../LibraryCard";
import LibraryGridSkeleton from "../LibraryGridSkeleton";
import LibraryError from "../LibraryError";

const LibraryGrid = ({
  items,
  isLoading,
  isError,
  onRetry
}: {
  items: ILibraryItem[];
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}) => {
  if (isLoading) return <LibraryGridSkeleton />;
  if (isError) return <LibraryError onRetry={onRetry} />;

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-5">
      {items.map((item) => (
        <LibraryCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default LibraryGrid;
