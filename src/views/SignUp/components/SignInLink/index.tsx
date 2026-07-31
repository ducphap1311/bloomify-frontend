// libs
import Link from "next/link";

const SignInLink = () => {
  return (
    <p className="text-center">
      Already have an account?{" "}
      <Link
        href="/sign-in"
        className="font-medium text-blue-600 hover:underline"
      >
        Sign in
      </Link>
    </p>
  );
};

export default SignInLink;
