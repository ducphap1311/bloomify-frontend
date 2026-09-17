// types
import type { TBillingCycle } from "./Pricing";

export type TPlan = "free" | "premium";

export type TSubscriptionStatus =
  | "active"
  | "past_due"
  | "canceled"
  | "unpaid"
  | "trialing"
  | "incomplete"
  | "incomplete_expired";

export interface ISubscription {
  plan: TPlan;
  status: TSubscriptionStatus | null;
  cycle: TBillingCycle | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
}

export type TBillingView = "free" | "active" | "ending" | "past-due";
