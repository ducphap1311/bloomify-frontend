"use client";
// components
import FavoriteHeart from "../../components/FavoriteHeart";
import TrackDetails from "../../components/TrackDetails";
import AddToPlaylistMenu from "@/components/AddToPlaylistMenu";
// hooks
import { usePlayer } from "@/contexts/PlayerProvider";

const TrackInfo = () => {
  const { currentTrack } = usePlayer();

  return (
    <div className="flex items-center gap-3">
      <TrackDetails />
      <FavoriteHeart key={currentTrack?.videoId} />
      <AddToPlaylistMenu song={currentTrack} />
    </div>
  );
};

export default TrackInfo;
