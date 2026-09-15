// components
import BrandLogo from "@/components/BrandLogo";

const PricingHeader = () => (
  <div className="flex flex-col items-center gap-3 text-center">
    <BrandLogo />
    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
      Your music, your way
    </h1>
    <p className="text-muted-foreground max-w-lg text-sm sm:text-base">
      Start free and keep every playlist you build. Go Premium when you outgrow
      the limits.
    </p>
  </div>
);

export default PricingHeader;
