// components
import LibraryTitle from "../../components/LibraryTitle";
import NewPlaylistButton from "../../components/NewPlaylistButton";

const LibraryHeader = () => {
  return (
    <div className="flex items-end justify-between gap-4">
      <LibraryTitle />
      <NewPlaylistButton />
    </div>
  );
};

export default LibraryHeader;
