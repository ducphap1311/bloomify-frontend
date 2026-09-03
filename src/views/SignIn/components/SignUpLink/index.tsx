// libs
import Link from "next/link";
// others
import CONSTANTS from "@/constants";

const { SIGN_UP, AUTH_SIGN_UP } = CONSTANTS.ROUTES;

const SignUpLink = ({ inModal = false }: { inModal?: boolean }) => {
  return (
    <p className="text-center text-sm">
      Don&apos;t have an account?{" "}
      <Link
        href={inModal ? SIGN_UP : AUTH_SIGN_UP}
        replace={inModal}
        className="font-medium text-blue-600 hover:text-blue-600/80"
      >
        Sign up
      </Link>
    </p>
  );
};

export default SignUpLink;
