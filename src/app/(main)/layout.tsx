// libs
import Script from "next/script";
// components
import Header from "@/components/Header";
import Player from "@/components/Player";
import Sidebar from "@/components/Sidebar";
import { PlayerProvider } from "@/contexts/PlayerProvider";
import AuthProvider from "@/wrappers/AuthProvider";
// others
import "../globals.css";

export default function RootLayout({
  children,
  authModal
}: Readonly<{
  children: React.ReactNode;
  authModal: React.ReactNode;
}>) {
  return (
    <AuthProvider>
      <PlayerProvider>
        <div className="flex h-screen flex-col overflow-hidden">
          <Header />
          <div className="flex min-h-0 flex-1">
            <Sidebar />
            <main className="flex-1 overflow-y-auto">{children}</main>
          </div>
          <Player />
        </div>
        {authModal}
        <Script
          src="https://www.youtube.com/iframe_api"
          strategy="afterInteractive"
        />
      </PlayerProvider>
    </AuthProvider>
  );
}
