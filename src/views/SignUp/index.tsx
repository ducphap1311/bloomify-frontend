// components
import BrandLogo from "@/components/BrandLogo";
import SignUpForm from "./mains/SignUpForm";
import SignInLink from "./mains/SignInLink";

const SignUp = ({ hideLogo = false }: { hideLogo?: boolean }) => {
  return (
    <div className="w-full max-w-md space-y-6">
      {!hideLogo && <BrandLogo />}
      <SignUpForm />
      <SignInLink />
    </div>
  );
};

export default SignUp;
