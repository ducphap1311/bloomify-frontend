// components
import AuthModal from "@/components/AuthModal";
import SignUp from "@/views/SignUp";

const InterceptedSignUpPage = () => {
  return (
    <AuthModal>
      <SignUp hideLogo />
    </AuthModal>
  );
};

export default InterceptedSignUpPage;
