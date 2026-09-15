"use client";
// libs
import { Sparkles } from "lucide-react";
// components
import SettingsSectionHeader from "../../components/SettingsSectionHeader";
import CurrentPlanRow from "../../components/CurrentPlanRow";
import PlanUsageList from "../../components/PlanUsageList";
// hooks
import { useLikedSongs, usePlaylists } from "@/hooks";

const SubscriptionSection = () => {
  const { data: playlists = [] } = usePlaylists();
  const { data: likedSongs = [] } = useLikedSongs();

  const isPremium = false;

  return (
    <section className="bg-card rounded-xl border">
      <SettingsSectionHeader
        icon={Sparkles}
        title="Subscription"
        description="Your plan and how much of it you are using"
        iconClass="bg-violet-500/10 text-violet-600"
      />
      <div className="flex flex-col divide-y px-4 md:px-5">
        <CurrentPlanRow isPremium={isPremium} />
        {!isPremium && (
          <PlanUsageList
            playlistCount={playlists.length}
            likedSongCount={likedSongs.length}
          />
        )}
      </div>
    </section>
  );
};

export default SubscriptionSection;
