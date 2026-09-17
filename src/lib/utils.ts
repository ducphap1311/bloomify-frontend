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
