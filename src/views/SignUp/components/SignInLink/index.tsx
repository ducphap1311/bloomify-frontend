// libs
import Link from "next/link";

const SignInLink = () => {
  return (
    <p className="text-center text-sm">
      Already have an account?{" "}
      <Link
        href="/sign-in"
        className="font-medium text-blue-600 hover:text-blue-600/80"
      >
        Sign in
      </Link>
    </p>
  );
};

export default SignInLink;
