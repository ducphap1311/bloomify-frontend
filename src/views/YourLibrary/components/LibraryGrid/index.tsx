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
  if (isError) return <LibraryError onRetry={onRetry} />;

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(130px,1fr))] gap-4 sm:grid-cols-[repeat(auto-fill,minmax(160px,1fr))] sm:gap-5">
      {isLoading ? (
        <LibraryGridSkeleton />
      ) : (
        items.map((item) => <LibraryCard key={item.id} item={item} />)
      )}
    </div>
  );
};

export default LibraryGrid;
