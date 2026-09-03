// libs
import { redirect } from "next/navigation";
// others
import CONSTANTS from "@/constants";

const SignUpPage = () => redirect(CONSTANTS.ROUTES.AUTH_SIGN_UP);

export default SignUpPage;
