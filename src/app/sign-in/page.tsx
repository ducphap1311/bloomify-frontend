// libs
import { redirect } from "next/navigation";
// others
import CONSTANTS from "@/constants";

const SignInPage = () => redirect(CONSTANTS.ROUTES.AUTH_SIGN_IN);

export default SignInPage;
