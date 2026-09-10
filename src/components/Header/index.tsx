// components
import AccountMenu from "./mains/AccountMenu";
import HeaderLogo from "./mains/HeaderLogo";
import ThemeSwitch from "./mains/ThemeSwitch";
import SongSearch from "./mains/SongSearch";
import MobileSidebar from "../Sidebar/mains/MobileSidebar";

const Header = () => {
  return (
    <header className="bg-background flex h-[72] items-center gap-3 border-b px-4 md:gap-4 md:px-8 lg:px-16">
      <div className="flex shrink-0 items-center gap-1">
        <MobileSidebar />
        <HeaderLogo />
      </div>
      <div className="flex flex-1 justify-center">
        <SongSearch />
      </div>
      <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-4 md:gap-10">
        <ThemeSwitch />
        <AccountMenu />
      </div>
    </header>
  );
};

export default Header;
