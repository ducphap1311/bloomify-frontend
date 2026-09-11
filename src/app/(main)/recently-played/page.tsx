// types
import type { Metadata } from "next";
// components
import RecentlyPlayed from "@/views/RecentlyPlayed";

export const metadata: Metadata = {
  title: "Recently played",
  description: "Your listening history on Bloomify, most recent tracks first."
};

const RecentlyPlayedPage = () => <RecentlyPlayed />;

export default RecentlyPlayedPage;
