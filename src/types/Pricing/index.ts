export type TBillingCycle = "monthly" | "yearly";

export type TPricingViewer = "loading" | "guest" | "free" | "premium";

export interface IPricingPlan {
  key: "free" | "premium";
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  isFeatured?: boolean;
}
