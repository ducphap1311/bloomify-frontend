"use client";
// libs
import { Maximize2, Minimize2 } from "lucide-react";
import { useEffect, useState } from "react";
// components
import PlayerControlButton from "../PlayerControlButton";

const ScreenSizeButton = () => {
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
    <PlayerControlButton
      label={isFullScreen ? "Exit full screen" : "Full screen"}
      pressed={isFullScreen}
      onClick={toggleFullScreen}
      className="text-muted-foreground hover:text-foreground transition hover:scale-110 active:scale-95"
    >
      {isFullScreen ? (
        <Minimize2 className="size-5" />
      ) : (
        <Maximize2 className="size-5" />
      )}
    </PlayerControlButton>
  );
};

export default ScreenSizeButton;
