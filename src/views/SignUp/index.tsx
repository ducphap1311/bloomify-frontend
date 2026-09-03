// components
import BrandLogo from "@/components/BrandLogo";
import SignUpForm from "./mains/SignUpForm";

const SignUp = ({ inModal = false }: { inModal?: boolean }) => {
  return (
    <div className="w-full max-w-md space-y-6">
      {!inModal && <BrandLogo />}
      <SignUpForm inModal={inModal} />
    </div>
  );
};

export default SignUp;
