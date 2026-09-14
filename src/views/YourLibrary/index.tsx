// libs
import { Suspense } from "react";
// components
import LibraryHeader from "./mains/LibraryHeader";
import LibraryContent from "./mains/LibraryContent";
import LibraryContentSkeleton from "./components/LibraryContentSkeleton";

const YourLibrary = () => {
  return (
    <div className="flex flex-col gap-5 px-4 py-4 md:gap-6 md:px-6 md:py-6 lg:px-8">
      <LibraryHeader />
      <Suspense fallback={<LibraryContentSkeleton />}>
        <LibraryContent />
      </Suspense>
    </div>
  );
};

export default YourLibrary;
