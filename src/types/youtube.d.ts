export {};

declare global {
  namespace YT {
    interface PlayerEvent {
      target: Player;
    }

    interface PlayerOptions {
      height?: string | number;
      width?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: PlayerEvent) => void;
      };
    }

    class Player {
      constructor(el: string | HTMLElement, options: PlayerOptions);
      destroy(): void;
    }
  }

  interface Window {
    YT?: typeof YT;
    onYouTubeIframeAPIReady: () => void;
  }
}
