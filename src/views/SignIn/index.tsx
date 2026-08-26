// components
import BrandLogo from "@/components/BrandLogo";
import SignInForm from "./mains/SignInForm";
import SignUpLink from "./mains/SignUpLink";

const SignIn = ({ hideLogo = false }: { hideLogo?: boolean }) => {
  return (
    <div className="w-full max-w-md space-y-6">
      {!hideLogo && <BrandLogo />}
      <SignInForm />
      <SignUpLink />
    </div>
  );
};

export default SignIn;
