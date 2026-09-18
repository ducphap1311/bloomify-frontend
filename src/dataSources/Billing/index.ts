// types
import type { ISubscription, TBillingView } from "@/types/Billing";

export const CHECKOUT_COOLDOWN_SECONDS = 60;

export const PERIOD_END_FORMATTER = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric"
});

export const BILLING_VIEWS: Record<
  TBillingView,
  {
    badge: string;
    tone: "neutral" | "success" | "warning" | "danger";
    action: "upgrade" | "manage" | "resume" | "update-card";
  }
> = {
  free: { badge: "Free", tone: "neutral", action: "upgrade" },
  canceled: { badge: "Canceled", tone: "neutral", action: "upgrade" },
  active: { badge: "Active", tone: "success", action: "manage" },
  ending: { badge: "Ending soon", tone: "warning", action: "resume" },
  "past-due": {
    badge: "Payment failed",
    tone: "danger",
    action: "update-card"
  }
};

export const BILLING_TONE_CLASSES = {
  neutral: "bg-muted text-muted-foreground",
  success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  warning: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  danger: "bg-destructive/10 text-destructive"
} as const;

export const BILLING_PERIOD_LABELS: Record<TBillingView, string> = {
  free: "",
  canceled: "Canceled on",
  active: "Renews on",
  ending: "Ends on",
  "past-due": "Retrying payment until"
};

export const BILLING_BANNERS: Partial<
  Record<
    TBillingView,
    { title: string; description: string; className: string }
  >
> = {
  "past-due": {
    title: "Payment failed",
    description:
      "We could not charge your card. Update it to keep Premium, or you will lose access soon.",
    className: "bg-destructive/10 text-destructive border-destructive/30"
  },
  ending: {
    title: "Subscription ending",
    description:
      "Premium stays active until the end of this billing period. You can resume any time before then.",
    className:
      "bg-amber-500/10 text-amber-700 border-amber-500/30 dark:text-amber-400"
  }
};

export const getBillingView = (
  subscription: ISubscription | null
): TBillingView => {
  if (!subscription) return "free";

  const { plan, status, cancelAtPeriodEnd } = subscription;

  if (plan === "premium") {
    if (status === "past_due") return "past-due";
    if (status === "active" || status === "trialing") {
      return cancelAtPeriodEnd ? "ending" : "active";
    }
  }

  if (status === "canceled" || status === "unpaid") return "canceled";

  return "free";
};

export const getBillingPeriod = (
  view: TBillingView,
  subscription: ISubscription | null
) => {
  if (!subscription) return null;

  const date =
    view === "canceled"
      ? subscription.canceledAt
      : subscription.currentPeriodEnd;

  if (!date) return null;

  return { label: BILLING_PERIOD_LABELS[view], date };
};
