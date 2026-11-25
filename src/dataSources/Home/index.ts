// types
import type { IHomeFaqItem } from "@/types/Home";
// dataSources
import { FREE_LIMITS } from "@/dataSources/Pricing";
// others
import CONSTANTS from "@/constants";

const { PRICING } = CONSTANTS.ROUTES;

export const HOME_FAQ: IHomeFaqItem[] = [
  {
    question: "Is Bloomify free?",
    answer: `Yes. The Free plan includes unlimited listening and search, up to ${FREE_LIMITS.PLAYLISTS} playlists with ${FREE_LIMITS.SONGS_PER_PLAYLIST} songs each, and up to ${FREE_LIMITS.LIKED_SONGS} liked songs.`
  },
  {
    question: "What does Bloomify Premium include?",
    answer:
      "Premium removes the limits on playlists, songs per playlist and liked songs, with monthly or yearly billing.",
    link: { href: PRICING, label: "Compare plans" }
  },
  {
    question: "How do I cancel Premium?",
    answer:
      "Go to Settings, open Billing and click “Manage subscription”. Premium keeps working until the end of the period you already paid for."
  },
  {
    question: "Can I use Bloomify on my phone?",
    answer:
      "Yes. Bloomify runs in the browser on phones, tablets and computers, so there is nothing to install."
  }
];
