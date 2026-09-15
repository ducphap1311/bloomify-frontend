// libs
import { Check } from "lucide-react";

const PricingFeature = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2 text-sm">
    <Check className="mt-0.5 size-4 shrink-0 text-blue-600" />
    <span>{children}</span>
  </li>
);

export default PricingFeature;
