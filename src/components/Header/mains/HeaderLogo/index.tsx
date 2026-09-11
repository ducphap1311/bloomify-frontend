// libs
import Link from "next/link";
// others
import CONSTANTS from "@/constants";

const { HOME } = CONSTANTS.ROUTES;

const HeaderLogo = () => {
  return (
    <Link href={HOME} className="flex items-center gap-2">
      <div className="bg-brand-gradient flex size-9 items-center justify-center rounded-lg text-lg font-bold text-white">
        B
      </div>
      <span className="text-foreground hidden text-[18px] font-bold sm:inline">
        Bloomify
      </span>
    </Link>
  );
};

export default HeaderLogo;
