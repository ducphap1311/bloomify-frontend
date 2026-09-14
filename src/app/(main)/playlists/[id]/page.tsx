// types
import type { Metadata } from "next";
// components
import PlaylistDetails from "@/views/PlaylistDetails";
// others
import createPageMetadata from "@/utils/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Playlist",
  description:
    "Play, search and reorder the songs you saved in this Bloomify playlist."
});

const PlaylistDetailsPage = async ({
  params
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  return <PlaylistDetails id={id} />;
};

export default PlaylistDetailsPage;
