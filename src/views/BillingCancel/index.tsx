// components
import BillingCancelActions from "./mains/BillingCancelActions";
import BillingCancelMessage from "./mains/BillingCancelMessage";

const BillingCancel = () => (
  <div className="flex flex-col items-center gap-6 px-4 py-24 text-center">
    <BillingCancelMessage />
    <BillingCancelActions />
  </div>
);

export default BillingCancel;
