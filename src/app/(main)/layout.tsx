// libs
import Script from "next/script";
// components
import Header from "@/components/Header";
import Player from "@/components/Player";
import Sidebar from "@/components/Sidebar";
import UpgradeDialog from "@/components/UpgradeDialog";
import ChatWidget from "@/components/ChatWidget";
import { ChatProvider } from "@/contexts/ChatProvider";
import { PlayerProvider } from "@/contexts/PlayerProvider";
import { SearchFocusProvider } from "@/contexts/SearchFocusProvider";
import AuthWrapper from "@/wrappers/AuthWrapper";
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
    <AuthWrapper>
      <ChatProvider>
        <PlayerProvider>
          <SearchFocusProvider>
            <div className="flex h-dvh flex-col overflow-hidden">
              <Header />
              <div className="relative flex min-h-0 flex-1">
                <Sidebar />
                <main className="flex-1 overflow-y-auto">{children}</main>
                <ChatWidget />
              </div>
              <Player />
            </div>
          </SearchFocusProvider>
          {authModal}
          <UpgradeDialog />
          <Script
            src="https://www.youtube.com/iframe_api"
            strategy="afterInteractive"
          />
        </PlayerProvider>
      </ChatProvider>
    </AuthWrapper>
  );
}
