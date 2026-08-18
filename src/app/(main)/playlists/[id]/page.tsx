// components
import PlaylistDetails from "@/views/PlaylistDetails";

const PlaylistDetailsPage = async ({
  params
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;

  return <PlaylistDetails id={id} />;
};

export default PlaylistDetailsPage;
