// libs
import Link from "next/link";
// others
import CONSTANTS from "@/constants";

const { SIGN_UP } = CONSTANTS.ROUTES;

const SignUpLink = () => {
  return (
    <p className="text-center text-sm">
      Don&apos;t have an account?{" "}
      <Link
        href={SIGN_UP}
        className="font-medium text-blue-600 hover:text-blue-600/80"
      >
        Sign up
      </Link>
    </p>
  );
};

export default SignUpLink;
