// components
import BrandLogo from "@/components/BrandLogo";
import SignInForm from "./mains/SignInForm";

const SignIn = () => {
  return (
    <div className="w-full max-w-md space-y-6">
      <BrandLogo />
      <SignInForm />
    </div>
  );
};

export default SignIn;
