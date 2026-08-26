// components
import BrandLogo from "@/components/BrandLogo";
import SignUpForm from "./mains/SignUpForm";

const SignUp = ({ hideLogo = false }: { hideLogo?: boolean }) => {
  return (
    <div className="w-full max-w-md space-y-6">
      {!hideLogo && <BrandLogo />}
      <SignUpForm />
    </div>
  );
};

export default SignUp;
