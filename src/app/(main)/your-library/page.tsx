// types
import type { Metadata } from "next";
// components
import YourLibrary from "@/views/YourLibrary";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Your Library",
  description:
    "Browse every playlist you have created or saved, sorted the way you want.",
  path: "/your-library"
});

const YourLibraryPage = () => <YourLibrary />;

export default YourLibraryPage;
