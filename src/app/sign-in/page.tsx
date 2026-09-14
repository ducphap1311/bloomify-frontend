// libs
import { permanentRedirect } from "next/navigation";
// others
import CONSTANTS from "@/constants";

const SignInPage = () => permanentRedirect(CONSTANTS.ROUTES.AUTH_SIGN_IN);

export default SignInPage;
