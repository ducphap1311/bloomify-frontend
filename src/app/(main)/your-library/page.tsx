// types
import type { Metadata } from "next";
// components
import YourLibrary from "@/views/YourLibrary";

export const metadata: Metadata = {
  title: "Your Library",
  description:
    "Browse every playlist you have created or saved, sorted the way you want."
};

const YourLibraryPage = () => <YourLibrary />;

export default YourLibraryPage;
