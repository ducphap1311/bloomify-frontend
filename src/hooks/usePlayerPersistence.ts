"use client";
// libs
import { useCallback, useEffect, useRef } from "react";
// types
import type { ISong } from "@/types/common";
import type { IPlayerPosition, IQueueSnapshot } from "@/types/Player";
// hooks
import useAuthStatus from "./useAuthStatus";
import useCurrentUser from "./useCurrentUser";
// others
import {
  readPlayerState,
  writePlayerPosition,
  writeQueueSnapshot
} from "@/services/player/playerStorage";

const GUEST_OWNER = "guest";
const SAVE_POSITION_EVERY_MS = 5000;

const usePlayerPersistence = ({
  queue,
  originalQueue,
  currentSongIndex,
  currentTrack,
  currentQueueId,
  isShuffle,
  playerRef,
  isPlaying,
  onRestore
}: {
  queue: ISong[];
  originalQueue: ISong[];
  currentSongIndex: number;
  currentTrack: ISong | null;
  currentQueueId: string | null;
  isShuffle: boolean;
  playerRef: React.RefObject<YT.Player | null>;
  isPlaying: boolean;
  onRestore: (
    snapshot: IQueueSnapshot,
    position: IPlayerPosition | null
  ) => void;
}) => {
  const authStatus = useAuthStatus();
  const user = useCurrentUser();
  const owner = authStatus === "pending" ? null : (user?.id ?? GUEST_OWNER);

  const ownerRef = useRef(owner);
  const currentTrackRef = useRef(currentTrack);
  const onRestoreRef = useRef(onRestore);
  const hasRestoredRef = useRef(false);
  const restoredPositionRef = useRef<IPlayerPosition | null>(null);

  useEffect(() => {
    ownerRef.current = owner;
    currentTrackRef.current = currentTrack;
    onRestoreRef.current = onRestore;
  });

  useEffect(() => {
    if (!owner || hasRestoredRef.current) return;

    hasRestoredRef.current = true;
    if (currentTrackRef.current) return;

    const saved = readPlayerState(owner);
    if (!saved) return;

    restoredPositionRef.current = saved.position;
    onRestoreRef.current(saved.snapshot, saved.position);
  }, [owner]);

  useEffect(() => {
    if (!owner || !currentTrack) return;

    writeQueueSnapshot(owner, {
      queue,
      originalQueue,
      currentSongIndex,
      currentTrack,
      currentQueueId,
      isShuffle
    });
  }, [
    owner,
    queue,
    originalQueue,
    currentSongIndex,
    currentTrack,
    currentQueueId,
    isShuffle
  ]);

  const savePosition = useCallback(() => {
    const storageOwner = ownerRef.current;
    const track = currentTrackRef.current;
    const player = playerRef.current;

    if (!storageOwner || !track) return;
    if (restoredPositionRef.current?.videoId === track.videoId) return;
    if (typeof player?.getCurrentTime !== "function") return;

    const currentTime = player.getCurrentTime();
    const duration = player.getDuration();
    if (!Number.isFinite(currentTime) || !Number.isFinite(duration)) return;

    writePlayerPosition(storageOwner, {
      videoId: track.videoId,
      currentTime,
      duration
    });
  }, [playerRef]);

  useEffect(() => {
    if (!isPlaying) {
      savePosition();
      return;
    }

    restoredPositionRef.current = null;
    const id = setInterval(savePosition, SAVE_POSITION_EVERY_MS);

    return () => clearInterval(id);
  }, [isPlaying, savePosition]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") savePosition();
    };

    window.addEventListener("pagehide", savePosition);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("pagehide", savePosition);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [savePosition]);
};

export default usePlayerPersistence;
