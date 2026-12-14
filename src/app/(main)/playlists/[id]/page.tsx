// libs
import { Suspense } from "react";
// types
import type { Metadata } from "next";
// components
import PlaylistDetails from "@/views/PlaylistDetails";
import PlaylistDetailsSkeleton from "@/views/PlaylistDetails/mains/PlaylistDetailsSkeleton";
// others
import { getPlaylistIdFromParam } from "@/lib/playlistPath";
import createPageMetadata from "@/lib/seo";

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

  return (
    <Suspense fallback={<PlaylistDetailsSkeleton />}>
      <PlaylistDetails id={getPlaylistIdFromParam(id)} />
    </Suspense>
  );
};

export default PlaylistDetailsPage;
