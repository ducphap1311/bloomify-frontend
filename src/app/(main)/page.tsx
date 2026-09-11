// types
import type { Metadata } from "next";
// components
import Home from "@/views/Home";

export const metadata: Metadata = {
  alternates: { canonical: "/" }
};

const HomePage = () => <Home />;

export default HomePage;
