// components
import SignInForm from "./mains/SignInForm";
import SignInLogo from "./mains/SignLogo";

const SignIn = () => {
  return (
    <div className="w-full max-w-md space-y-6">
      <SignInLogo />
      <SignInForm />
    </div>
  );
};

export default SignIn;
