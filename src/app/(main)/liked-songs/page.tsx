// types
import type { Metadata } from "next";
// components
import LikedSongs from "@/views/LikedSongs";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Liked Songs",
  description:
    "Every track you have liked, gathered in one playlist you can search, shuffle and reorder.",
  path: "/liked-songs"
});

const LikedSongsPage = () => <LikedSongs />;

export default LikedSongsPage;
