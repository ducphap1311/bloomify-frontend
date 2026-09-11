// libs
import Link from "next/link";
// types
import type { Metadata } from "next";
// components
import BrandLogo from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

export const metadata: Metadata = {
  title: "Page not found"
};

const NotFound = () => (
  <div className="bg-muted/40 flex min-h-dvh flex-col items-center justify-center gap-6 p-4 text-center">
    <BrandLogo />
    <div className="flex flex-col items-center gap-2">
      <span className="text-muted-foreground text-sm font-medium">
        Error 404
      </span>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
        This page doesn&rsquo;t exist
      </h1>
      <p className="text-muted-foreground max-w-md text-sm sm:text-base">
        The link may be broken or the page may have moved. Everything you have
        saved is still in your library.
      </p>
    </div>
    <Button
      render={<Link href={ROUTES.HOME} />}
      size="lg"
      className="cursor-pointer"
    >
      Back to home
    </Button>
  </div>
);

export default NotFound;
