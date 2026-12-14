import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const shuffle = <T>(items: T[]) => {
  const arr = [...items];

  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
};

type TUpgradePromptHandler = (message: string) => void;

let handler: TUpgradePromptHandler | null = null;

export const registerUpgradePrompt = (next: TUpgradePromptHandler) => {
  handler = next;

  return () => {
    if (handler === next) handler = null;
  };
};

export const showUpgradePrompt = (message: string) => handler?.(message);

const PLAYLIST_ID_PATTERN = /[a-f\d]{24}$/i;
const SLUG_MAX_LENGTH = 60;

const toSlug = (name: string) =>
  name
    .replace(/đ/gi, "d")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .slice(0, SLUG_MAX_LENGTH)
    .replace(/^-+|-+$/g, "");

export const getPlaylistPath = ({
  _id,
  name
}: {
  _id: string;
  name: string;
}) => {
  const slug = toSlug(name);

  return `/playlists/${slug ? `${slug}-${_id}` : _id}`;
};

export const getPlaylistIdFromParam = (param: string) =>
  param.match(PLAYLIST_ID_PATTERN)?.[0] ?? param;
