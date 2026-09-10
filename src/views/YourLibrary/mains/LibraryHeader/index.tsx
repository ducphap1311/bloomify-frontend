// components
import LibraryTitle from "../../components/LibraryTitle";
import NewPlaylistButton from "../../components/NewPlaylistButton";

const LibraryHeader = () => {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
      <LibraryTitle />
      <NewPlaylistButton />
    </div>
  );
};

export default LibraryHeader;
