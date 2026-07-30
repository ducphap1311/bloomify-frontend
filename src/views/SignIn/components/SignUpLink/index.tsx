// libs
import Link from "next/link";

const SignUpLink = () => {
  return (
    <p className="text-center">
      Don&apos;t have an account?{" "}
      <Link
        href="/sign-up"
        className="font-medium text-blue-600 hover:underline"
      >
        Sign up
      </Link>
    </p>
  );
};

export default SignUpLink;
