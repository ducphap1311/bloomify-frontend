"use client";
// libs
import Link from "next/link";
// dataSources
import { LIBRARY_GRADIENTS } from "@/dataSources/YourLibrary";
// components
import ContinueCard from "../../components/ContinueCard";
import ContinueCardSkeleton from "../../components/ContinueCardSkeleton";
// hooks
import { useLikedSongs, usePlaylists } from "@/hooks";
// others
import CONSTANTS from "@/constants";
import { getPlaylistPath } from "@/lib/playlistPath";

const { LIKED_QUEUE_ID, ROUTES } = CONSTANTS;
const MAX_PLAYLISTS = 2;

const ContinueListening = () => {
  const { data: likedSongs = [] } = useLikedSongs();
  const { data: playlists = [], isLoading: isPlaylistsLoading } =
    usePlaylists();

  const topPlaylists = playlists.slice(0, MAX_PLAYLISTS);

  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold">Continue listening</h2>
        <Link
          href={ROUTES.LIBRARY}
          className="text-sm font-medium text-blue-600 hover:text-blue-600/80"
        >
          See all
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
        <ContinueCard
          href={ROUTES.LIKED_SONGS}
          queueId={LIKED_QUEUE_ID}
          title="Liked Songs"
          subtitle={
            likedSongs.length
              ? `${likedSongs.length} saved favorites`
              : "Your saved favorites"
          }
          gradient="from-violet-500 to-purple-600"
          isLiked
        />
        {isPlaylistsLoading
          ? Array.from({ length: MAX_PLAYLISTS }, (_, index) => (
              <ContinueCardSkeleton key={index} />
            ))
          : topPlaylists.map((playlist, index) => (
              <ContinueCard
                key={playlist._id}
                href={getPlaylistPath(playlist)}
                queueId={playlist._id}
                title={playlist.name}
                subtitle={
                  playlist.description ||
                  `${playlist.songCount} ${playlist.songCount === 1 ? "song" : "songs"}`
                }
                gradient={LIBRARY_GRADIENTS[index % LIBRARY_GRADIENTS.length]}
              />
            ))}
      </div>
    </section>
  );
};

export default ContinueListening;
