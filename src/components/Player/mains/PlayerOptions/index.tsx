"use client";
// libs
import { ListMusic, Maximize2, Minimize2 } from "lucide-react";
// components
import VolumeControl from "../../components/VolumeControl";
import { useEffect, useState } from "react";

const PlayerOptions = () => {
  const [isFullScreen, setIsFullScreen] = useState<boolean>(false);

  useEffect(() => {
    const onChange = () => setIsFullScreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);

    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullScreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen().catch(() => {});
  };

  return (
    <div className="flex items-center justify-end gap-4">
      <button className="text-muted-foreground hover:text-foreground cursor-pointer">
        <ListMusic className="size-5" />
      </button>
      <button
        onClick={toggleFullScreen}
        className="text-muted-foreground hover:text-foreground cursor-pointer transition hover:scale-110 active:scale-95"
      >
        {isFullScreen ? (
          <Minimize2 className="size-5" />
        ) : (
          <Maximize2 className="size-5" />
        )}
      </button>
      <VolumeControl />
    </div>
  );
};

export default PlayerOptions;
