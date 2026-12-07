// libs
import { useEffect, useRef, useState } from "react";
// others
import CONSTANTS from "@/constants";

const { PLAYER_ELEMENT_ID } = CONSTANTS;

const useYouTubePlayer = ({
  videoId,
  onEnded
}: {
  videoId?: string;
  onEnded: (player: YT.Player) => void;
}) => {
  const playerRef = useRef<YT.Player | null>(null);
  const [isPlayerReady, setIsPlayerReady] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const onEndedRef = useRef(onEnded);
  const pendingCueRef = useRef<{
    videoId: string;
    startSeconds: number;
  } | null>(null);

  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);

  useEffect(() => {
    const createPlayer = () => {
      playerRef.current = new window.YT.Player(PLAYER_ELEMENT_ID, {
        height: "100%",
        width: "100%",
        playerVars: {
          playsinline: 1,
          controls: 0,
          origin: window.location.origin
        },
        events: {
          onReady: () => {
            setIsPlayerReady(true);
          },
          onStateChange: (event) => {
            setIsPlaying(
              event.data === window.YT.PlayerState.PLAYING ||
                event.data === window.YT.PlayerState.BUFFERING
            );

            if (event.data === window.YT.PlayerState.ENDED) {
              onEndedRef.current(event.target);
            }
          }
        }
      });
    };

    if (window.YT?.Player) createPlayer();
    else window.onYouTubeIframeAPIReady = createPlayer;

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isPlayerReady || !videoId) return;

    const cue = pendingCueRef.current;
    pendingCueRef.current = null;

    if (cue?.videoId === videoId) {
      playerRef.current?.cueVideoById(videoId, cue.startSeconds);
    } else {
      playerRef.current?.loadVideoById(videoId);
    }
  }, [isPlayerReady, videoId]);

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;

    if (isPlaying) player.pauseVideo();
    else player.playVideo();
  };

  const cueWithoutPlaying = (videoId: string, startSeconds: number) => {
    pendingCueRef.current = { videoId, startSeconds };
  };

  return {
    playerRef,
    isPlayerReady,
    isPlaying,
    togglePlay,
    cueWithoutPlaying
  };
};

export default useYouTubePlayer;
