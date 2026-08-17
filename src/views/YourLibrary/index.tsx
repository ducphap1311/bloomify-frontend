// components
import LibraryHeader from "./mains/LibraryHeader";
import LibraryContent from "./mains/LibraryContent";

const YourLibrary = () => {
  return (
    <div className="flex flex-col gap-6 px-8 py-6">
      <LibraryHeader />
      <LibraryContent />
    </div>
  );
};

export default YourLibrary;
