// components
import AuthModal from "@/components/AuthModal";
import SignUp from "@/views/SignUp";

const InterceptedSignUpPage = () => {
  return (
    <AuthModal>
      <SignUp inModal />
    </AuthModal>
  );
};

export default InterceptedSignUpPage;
