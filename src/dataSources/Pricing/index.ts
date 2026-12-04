// types
import type { IPricingPlan, TBillingCycle } from "@/types/Pricing";

export const FREE_LIMITS = {
  PLAYLISTS: 5,
  SONGS_PER_PLAYLIST: 50,
  LIKED_SONGS: 100,
  ASSISTANT_QUESTIONS_PER_DAY: 10,
  ASSISTANT_PLAYLISTS_PER_DAY: 2
};

export const PREMIUM_LIMITS = {
  ASSISTANT_QUESTIONS_PER_DAY: 30,
  ASSISTANT_PLAYLISTS_PER_DAY: 10
};

export const YEARLY_DISCOUNT_LABEL = "Save 17%";

export const BILLING_CYCLE_OPTIONS: {
  key: TBillingCycle;
  label: string;
}[] = [
  { key: "monthly", label: "Monthly" },
  { key: "yearly", label: "Yearly" }
];

export const PRICING_PLANS: IPricingPlan[] = [
  {
    key: "free",
    name: "Free",
    tagline: "Enough to explore and build your first playlists.",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      "Unlimited listening, search and playback controls",
      `Up to ${FREE_LIMITS.PLAYLISTS} playlists`,
      `Up to ${FREE_LIMITS.SONGS_PER_PLAYLIST} songs in each playlist`,
      `Up to ${FREE_LIMITS.LIKED_SONGS} liked songs`,
      `${FREE_LIMITS.ASSISTANT_QUESTIONS_PER_DAY} AI Assistant questions a day, ${FREE_LIMITS.ASSISTANT_PLAYLISTS_PER_DAY} of which can build or add to a playlist`
    ]
  },
  {
    key: "premium",
    name: "Premium",
    tagline: "Unlock the whole library and keep everything you save.",
    monthlyPrice: 4.99,
    yearlyPrice: 49.99,
    isFeatured: true,
    features: [
      "Everything in Free",
      "Unlimited playlists",
      "Unlimited songs in each playlist",
      "Unlimited liked songs",
      `${PREMIUM_LIMITS.ASSISTANT_QUESTIONS_PER_DAY} AI Assistant questions a day, ${PREMIUM_LIMITS.ASSISTANT_PLAYLISTS_PER_DAY} of which can build or add to a playlist`
    ]
  }
];
