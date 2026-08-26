// components
import BrandLogo from "@/components/BrandLogo";
import SignInForm from "./mains/SignInForm";

const SignIn = ({ hideLogo = false }: { hideLogo?: boolean }) => {
  return (
    <div className="w-full max-w-md space-y-6">
      {!hideLogo && <BrandLogo />}
      <SignInForm />
    </div>
  );
};

export default SignIn;
