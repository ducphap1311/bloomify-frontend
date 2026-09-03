// components
import BrandLogo from "@/components/BrandLogo";
import SignInForm from "./mains/SignInForm";

const SignIn = ({ inModal = false }: { inModal?: boolean }) => {
  return (
    <div className="w-full max-w-md space-y-6">
      {!inModal && <BrandLogo />}
      <SignInForm inModal={inModal} />
    </div>
  );
};

export default SignIn;
