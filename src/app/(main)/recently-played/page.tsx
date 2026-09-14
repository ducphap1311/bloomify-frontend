// types
import type { Metadata } from "next";
// components
import RecentlyPlayed from "@/views/RecentlyPlayed";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Recently played",
  description: "Your listening history on Bloomify, most recent tracks first.",
  path: "/recently-played"
});

const RecentlyPlayedPage = () => <RecentlyPlayed />;

export default RecentlyPlayedPage;
