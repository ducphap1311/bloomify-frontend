// libs
import { Suspense } from "react";
// components
import { LikedSongsFilterProvider } from "@/contexts/LikedSongFilterProvider";
import LikedSongsBanner from "./mains/LikedSongsBanner";
import LikedSongsContentSkeleton from "./components/LikedSongsContentSkeleton";
import LikedSongsControls from "./mains/LikedSongsControls";
import LikedSongsTable from "./mains/LikedSongsTable";

const LikedSongs = () => {
  return (
    <div className="flex flex-col">
      <LikedSongsBanner />
      <Suspense fallback={<LikedSongsContentSkeleton />}>
        <LikedSongsFilterProvider>
          <LikedSongsControls />
          <LikedSongsTable />
        </LikedSongsFilterProvider>
      </Suspense>
    </div>
  );
};

export default LikedSongs;
