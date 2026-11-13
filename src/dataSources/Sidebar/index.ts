// libs
import { Clock, Heart, Home, Library, Sparkles } from "lucide-react";
// others
import CONSTANTS from "@/constants";

const { HOME, LIBRARY, RECENTLY_PLAYED, LIKED_SONGS, PRICING } =
  CONSTANTS.ROUTES;

export const MAIN_NAV = [
  { icon: Home, label: "Home", href: HOME },
  { icon: Library, label: "Your Library", href: LIBRARY },
  { icon: Clock, label: "Recently played", href: RECENTLY_PLAYED }
];

export const ACTIONS = [
  { icon: Heart, label: "Liked Songs", href: LIKED_SONGS }
];

export const PRICING_NAV = { icon: Sparkles, label: "Pricing", href: PRICING };
