// libs
import Link from "next/link";
import { ListMusic } from "lucide-react";
// components
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";

const { LIBRARY } = CONSTANTS.ROUTES;

const PlaylistNotFound = () => (
  <div className="flex flex-col items-center gap-4 px-4 py-24 text-center">
    <div className="bg-muted flex size-16 items-center justify-center rounded-full">
      <ListMusic className="text-muted-foreground size-7" />
    </div>
    <div className="space-y-1">
      <p className="font-medium">Playlist not found</p>
      <p className="text-muted-foreground text-sm">
        It may have been deleted, or the link is broken.
      </p>
    </div>
    <Button
      variant="outline"
      nativeButton={false}
      render={<Link href={LIBRARY} />}
    >
      Back to Library
    </Button>
  </div>
);

export default PlaylistNotFound;
