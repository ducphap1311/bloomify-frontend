// libs
import Link from "next/link";
// others
import CONSTANTS from "@/constants";

const { FORGOT_PASSWORD } = CONSTANTS.ROUTES;

const ForgotPasswordLink = () => {
  return (
    <Link
      href={FORGOT_PASSWORD}
      className="text-sm font-medium text-blue-600 hover:text-blue-600/80"
    >
      Forgot password?
    </Link>
  );
};

export default ForgotPasswordLink;
