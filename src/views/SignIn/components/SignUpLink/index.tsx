// libs
import Link from "next/link";

const SignUpLink = () => {
  return (
    <p className="text-center text-sm">
      Don&apos;t have an account?{" "}
      <Link
        href="/sign-up"
        className="font-medium text-blue-600 hover:text-blue-600/80"
      >
        Sign up
      </Link>
    </p>
  );
};

export default SignUpLink;
