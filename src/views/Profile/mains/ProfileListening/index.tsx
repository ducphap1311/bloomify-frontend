"use client";
// libs
import { Clock, Heart } from "lucide-react";
// components
import ListeningCard from "../../components/ListeningCard";
// hooks
import { useHistory, useLikedSongs } from "@/hooks";
// others
import CONSTANTS from "@/constants";

const { RECENTLY_PLAYED, LIKED_SONGS } = CONSTANTS.ROUTES;

const ProfileListening = () => {
  const { data: historyPage } = useHistory(1);
  const { data: likedSongs = [] } = useLikedSongs();

  const totalPlayed = historyPage?.total ?? 0;
  const likedCount = likedSongs.length;

  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold">Your listening</h2>
        <p className="text-muted-foreground text-sm">
          A snapshot of your music life.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
        <ListeningCard
          href={RECENTLY_PLAYED}
          eyebrow="Listening activity"
          title="Recently played"
          subtitle={`${totalPlayed} ${totalPlayed === 1 ? "song" : "songs"} in your history`}
          icon={Clock}
          iconClass="bg-blue-500/10 text-blue-600"
        />
        <ListeningCard
          href={LIKED_SONGS}
          eyebrow="Favorite collection"
          title="Liked Songs"
          subtitle={`${likedCount} ${likedCount === 1 ? "song" : "songs"} ready to play`}
          icon={Heart}
          iconClass="bg-rose-500/10 text-rose-500"
        />
      </div>
    </section>
  );
};

export default ProfileListening;
