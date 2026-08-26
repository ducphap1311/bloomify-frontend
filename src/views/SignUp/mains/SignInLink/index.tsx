// libs
import Link from "next/link";
// others
import CONSTANTS from "@/constants";

const { SIGN_IN } = CONSTANTS.ROUTES;

const SignInLink = () => {
  return (
    <p className="text-center text-sm">
      Already have an account?{" "}
      <Link
        href={SIGN_IN}
        className="font-medium text-blue-600 hover:text-blue-600/80"
      >
        Sign in
      </Link>
    </p>
  );
};

export default SignInLink;
