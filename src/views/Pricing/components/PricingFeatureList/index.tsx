// components
import PricingFeature from "../PricingFeature";

const PricingFeatureList = ({ features }: { features: string[] }) => (
  <ul className="flex flex-col gap-2">
    {features.map((feature) => (
      <PricingFeature key={feature}>{feature}</PricingFeature>
    ))}
  </ul>
);

export default PricingFeatureList;
