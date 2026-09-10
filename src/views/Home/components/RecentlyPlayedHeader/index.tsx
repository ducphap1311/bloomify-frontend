// libs
import Link from "next/link";
// others
import CONSTANTS from "@/constants";

const { RECENTLY_PLAYED } = CONSTANTS.ROUTES;

const RecentlyPlayedHeader = () => {
  return (
    <div className="flex items-start justify-between gap-3 sm:items-end">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="text-lg font-bold sm:text-xl">Recently played</h2>
        <p className="text-muted-foreground text-xs sm:text-sm">
          Jump back into your listening history
        </p>
      </div>
      <Link
        href={RECENTLY_PLAYED}
        className="shrink-0 text-sm font-medium text-blue-600 hover:text-blue-600/80"
      >
        View history
      </Link>
    </div>
  );
};

export default RecentlyPlayedHeader;
