// types
import type { ILibraryItem } from "@/types/YourLibrary";
// components
import LibraryCard from "../LibraryCard";
import LibraryGridSkeleton from "../LibraryGridSkeleton";

const LibraryGrid = ({
  items,
  isLoading
}: {
  items: ILibraryItem[];
  isLoading: boolean;
}) => {
  if (isLoading) return <LibraryGridSkeleton />;

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-5">
      {items.map((item) => (
        <LibraryCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default LibraryGrid;
