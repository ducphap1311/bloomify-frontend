export type TBillingCycle = "monthly" | "yearly";

export interface IPricingPlan {
  key: "free" | "premium";
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  isFeatured?: boolean;
}
