// libs
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
// others
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

const BackToLibrary = () => {
  return (
    <Link
      href={ROUTES.LIBRARY}
      className="text-muted-foreground hover:text-foreground group inline-flex w-fit items-center gap-2 text-sm font-medium transition"
    >
      <ArrowLeft className="size-4 transition group-hover:-translate-x-0.5" />
      Back to Your Library
    </Link>
  );
};

export default BackToLibrary;
