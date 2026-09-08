// libs
import Link from "next/link";
// others
import CONSTANTS from "@/constants";

const { RECENTLY_PLAYED } = CONSTANTS.ROUTES;

const RecentlyPlayedHeader = () => {
  return (
    <div className="flex items-end justify-between">
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-bold">Recently played</h2>
        <p className="text-muted-foreground text-sm">
          Jump back into your listening history
        </p>
      </div>
      <Link
        href={RECENTLY_PLAYED}
        className="text-sm font-medium text-blue-600 hover:text-blue-600/80"
      >
        View history
      </Link>
    </div>
  );
};

export default RecentlyPlayedHeader;
