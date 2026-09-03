// components
import AuthModal from "@/components/AuthModal";
import SignIn from "@/views/SignIn";

const InterceptedSignInPage = () => {
  return (
    <AuthModal>
      <SignIn inModal />
    </AuthModal>
  );
};

export default InterceptedSignInPage;
