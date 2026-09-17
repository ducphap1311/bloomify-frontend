// libs
import Link from "next/link";
// components
import { Button } from "@/components/ui/button";
import SettingsRow from "../SettingsRow";
// others
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

const CurrentPlanRow = ({ isPremium }: { isPremium: boolean }) => (
  <SettingsRow
    label="Current plan"
    description={
      isPremium
        ? "Premium, everything unlocked"
        : "Free, with limits on what you can save"
    }
  >
    <Button
      variant="outline"
      size="sm"
      nativeButton={false}
      render={<Link href={isPremium ? ROUTES.BILLING : ROUTES.PRICING} />}
      className="shrink-0 cursor-pointer"
    >
      {isPremium ? "Manage" : "See plans"}
    </Button>
  </SettingsRow>
);

export default CurrentPlanRow;
