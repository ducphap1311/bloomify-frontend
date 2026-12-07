// libs
import { useEffect, useRef, useState } from "react";
// types
import type { ISong } from "@/types/common";
import type { IQueueSnapshot } from "@/types/Player";
// others
import { shuffle } from "@/lib/utils";

const useQueue = () => {
  const [currentTrack, setCurrentTrack] = useState<ISong | null>(null);
  const [queue, setQueue] = useState<ISong[]>([]);
  const [originalQueue, setOriginalQueue] = useState<ISong[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState<number>(-1);
  const [currentQueueId, setCurrentQueueId] = useState<string | null>(null);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const queueRef = useRef(queue);
  const songIndexRef = useRef(currentSongIndex);
  const isCurrentRemovedRef = useRef(false);

  useEffect(() => {
    queueRef.current = queue;
  }, [queue]);

  useEffect(() => {
    songIndexRef.current = currentSongIndex;
  }, [currentSongIndex]);

  const playQueue = (
    songs: ISong[],
    startIndex = 0,
    queueId: string | null = null
  ) => {
    if (!songs.length) return;

    isCurrentRemovedRef.current = false;
    setQueue(songs);
    setCurrentSongIndex(startIndex);
    setCurrentTrack(songs[startIndex]);
    setCurrentQueueId(queueId);
    setOriginalQueue(songs);
    setIsShuffle(false);
  };

  const playNext = () => {
    const next = songIndexRef.current + 1;
    if (next < queueRef.current.length) {
      isCurrentRemovedRef.current = false;
      setCurrentSongIndex(next);
      setCurrentTrack(queueRef.current[next]);
    }
  };

  const playPrevious = () => {
    const prev = isCurrentRemovedRef.current
      ? songIndexRef.current
      : songIndexRef.current - 1;

    if (prev >= 0) {
      isCurrentRemovedRef.current = false;
      setCurrentSongIndex(prev);
      setCurrentTrack(queueRef.current[prev]);
    }
  };

  const removeFromQueue = (songId: string) => {
    const index = queueRef.current.findIndex((s) => s._id === songId);

    setOriginalQueue((prev) => prev.filter((s) => s._id !== songId));

    if (index === -1) return;

    setQueue((prev) => prev.filter((s) => s._id !== songId));

    if (index === songIndexRef.current) isCurrentRemovedRef.current = true;

    if (index <= songIndexRef.current) {
      setCurrentSongIndex((current) => current - 1);
    }
  };

  const addToQueue = (song: ISong) => {
    const append = (prev: ISong[]) =>
      prev.some((s) => s.videoId === song.videoId) ? prev : [...prev, song];

    setQueue(append);
    setOriginalQueue(append);
  };

  const reorderQueue = (songs: ISong[]) => {
    setOriginalQueue(songs);

    if (isShuffle) return;

    setQueue(songs);
    setCurrentSongIndex(
      songs.findIndex((s) => s.videoId === currentTrack?.videoId)
    );
  };

  const toggleShuffle = () => {
    const next = !isShuffle;
    setIsShuffle(next);

    if (!currentTrack) return;

    if (next) {
      const rest = originalQueue.filter((s) => s._id !== currentTrack._id);
      isCurrentRemovedRef.current = false;
      setQueue([currentTrack, ...shuffle(rest)]);
      setCurrentSongIndex(0);
    } else {
      const idx = originalQueue.findIndex((s) => s._id === currentTrack._id);
      setQueue(originalQueue);
      setCurrentSongIndex(idx >= 0 ? idx : 0);
    }
  };

  const startShuffled = (songs: ISong[], queueId: string | null = null) => {
    if (!songs.length) return;

    const start = Math.floor(Math.random() * songs.length);
    const first = songs[start];
    const rest = songs.filter((_, i) => i !== start);

    isCurrentRemovedRef.current = false;
    setOriginalQueue(songs);
    setQueue([first, ...shuffle(rest)]);
    setCurrentSongIndex(0);
    setCurrentTrack(first);
    setCurrentQueueId(queueId);
    setIsShuffle(true);
  };

  const restoreQueue = (snapshot: IQueueSnapshot) => {
    const {
      queue: songs,
      currentSongIndex: index,
      currentTrack: track
    } = snapshot;

    isCurrentRemovedRef.current = songs[index]?.videoId !== track.videoId;
    setQueue(songs);
    setOriginalQueue(snapshot.originalQueue);
    setCurrentSongIndex(index);
    setCurrentTrack(track);
    setCurrentQueueId(snapshot.currentQueueId);
    setIsShuffle(snapshot.isShuffle);
  };

  return {
    currentTrack,
    setCurrentTrack,
    queue,
    originalQueue,
    currentSongIndex,
    currentQueueId,
    isShuffle,
    playQueue,
    playNext,
    playPrevious,
    removeFromQueue,
    addToQueue,
    reorderQueue,
    toggleShuffle,
    startShuffled,
    restoreQueue
  };
};

export default useQueue;
