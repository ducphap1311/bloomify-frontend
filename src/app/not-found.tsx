// libs
import Link from "next/link";
import { Compass } from "lucide-react";
// types
import type { Metadata } from "next";
// components
import BrandLogo from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
// others
import CONSTANTS from "@/constants";

const { ROUTES } = CONSTANTS;

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found on Bloomify."
};

const NotFound = () => (
  <div className="flex min-h-dvh flex-col items-center justify-center gap-8 px-4 py-12 text-center">
    <BrandLogo />

    <div className="flex max-w-md flex-col items-center gap-5">
      <span
        aria-hidden
        className="bg-muted text-muted-foreground flex size-14 items-center justify-center rounded-full"
      >
        <Compass className="size-7" />
      </span>

      <div className="flex flex-col gap-2">
        <span className="text-muted-foreground text-xs font-semibold tracking-widest uppercase">
          Error 404
        </span>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          This page doesn&rsquo;t exist
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">
          The link may be broken or the page may have moved. Everything you
          saved is still in your library.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:justify-center">
        <Button
          nativeButton={false}
          render={<Link href={ROUTES.HOME} />}
          className="w-full cursor-pointer bg-blue-600 py-5 text-white transition hover:bg-blue-600/90 sm:w-auto sm:px-6"
        >
          Back to home
        </Button>
        <Button
          nativeButton={false}
          render={<Link href={ROUTES.LIBRARY} />}
          variant="outline"
          className="w-full cursor-pointer py-5 sm:w-auto sm:px-6"
        >
          Your Library
        </Button>
      </div>
    </div>
  </div>
);

export default NotFound;
