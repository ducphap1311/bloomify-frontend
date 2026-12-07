// types
import type {
  IPlayerPosition,
  IQueueSnapshot,
  ISavedPlayerState
} from "@/types/Player";
// others
import CONSTANTS from "@/constants";

const { PLAYER_STORAGE_KEY } = CONSTANTS;
const VERSION = 1;

const queueKey = (owner: string) => `${PLAYER_STORAGE_KEY}:${owner}:queue`;
const positionKey = (owner: string) =>
  `${PLAYER_STORAGE_KEY}:${owner}:position`;

const readJson = (key: string): unknown => {
  try {
    const raw = localStorage.getItem(key);

    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const writeJson = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

const isQueueSnapshot = (value: unknown): value is IQueueSnapshot => {
  const snapshot = value as Partial<IQueueSnapshot> | null;

  return (
    !!snapshot &&
    Array.isArray(snapshot.queue) &&
    Array.isArray(snapshot.originalQueue) &&
    Number.isInteger(snapshot.currentSongIndex) &&
    typeof snapshot.currentTrack?.videoId === "string"
  );
};

const isPositionOf = (
  value: unknown,
  videoId: string
): value is IPlayerPosition => {
  const position = value as Partial<IPlayerPosition> | null;

  return (
    position?.videoId === videoId &&
    Number.isFinite(position.currentTime) &&
    Number.isFinite(position.duration)
  );
};

export const readPlayerState = (owner: string): ISavedPlayerState | null => {
  const stored = readJson(queueKey(owner)) as {
    version?: number;
    snapshot?: unknown;
  } | null;

  if (stored?.version !== VERSION || !isQueueSnapshot(stored.snapshot)) {
    return null;
  }

  const snapshot: IQueueSnapshot = {
    ...stored.snapshot,
    currentQueueId: stored.snapshot.currentQueueId ?? null,
    isShuffle: stored.snapshot.isShuffle === true
  };
  const position = readJson(positionKey(owner));

  return {
    snapshot,
    position: isPositionOf(position, snapshot.currentTrack.videoId)
      ? position
      : null
  };
};

export const writeQueueSnapshot = (owner: string, snapshot: IQueueSnapshot) =>
  writeJson(queueKey(owner), { version: VERSION, snapshot });

export const writePlayerPosition = (owner: string, position: IPlayerPosition) =>
  writeJson(positionKey(owner), position);

export const clearPlayerState = (owner: string) => {
  try {
    localStorage.removeItem(queueKey(owner));
    localStorage.removeItem(positionKey(owner));
    return true;
  } catch {
    return false;
  }
};
