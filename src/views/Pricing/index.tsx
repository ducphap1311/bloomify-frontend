// components
import PricingHeader from "./components/PricingHeader";
import PricingPlans from "./mains/PricingPlans";

const Pricing = () => {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 p-4 md:gap-10 md:p-6 lg:p-8">
      <PricingHeader />
      <PricingPlans />
    </div>
  );
};

export default Pricing;
