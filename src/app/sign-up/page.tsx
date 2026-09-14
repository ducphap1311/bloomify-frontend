// libs
import { permanentRedirect } from "next/navigation";
// others
import CONSTANTS from "@/constants";

const SignUpPage = () => permanentRedirect(CONSTANTS.ROUTES.AUTH_SIGN_UP);

export default SignUpPage;
