// components
import AccountMenu from "./mains/AccountMenu";
import HeaderLogo from "./mains/HeaderLogo";
import ThemeSwitch from "./mains/ThemeSwitch";
import VideoSearch from "./mains/VideoSearch";

const Header = () => {
  return (
    <header className="bg-background flex h-[72] items-center gap-4 border-b px-16">
      <div className="flex items-center">
        <HeaderLogo />
      </div>
      <div className="flex flex-1 justify-center">
        <VideoSearch />
      </div>
      <div className="flex items-center justify-end gap-10">
        <ThemeSwitch />
        <AccountMenu />
      </div>
    </header>
  );
};

export default Header;
