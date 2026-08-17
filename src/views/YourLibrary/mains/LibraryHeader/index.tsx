// components
import NewPlaylistButton from "../../components/NewPlaylistButton";

const LibraryHeader = () => {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-blue-600">
          Your music space
        </span>
        <h1 className="text-4xl font-bold tracking-tight">Your Library</h1>
        <p className="text-muted-foreground">
          Everything you&rsquo;ve saved, in one place.
        </p>
      </div>
      <NewPlaylistButton />
    </div>
  );
};

export default LibraryHeader;
