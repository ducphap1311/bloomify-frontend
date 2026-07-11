// components
import AccountMenu from "../../components/AccountMenu";
import HeaderLogo from "../../components/HeaderLogo";
import ThemeSwitch from "../../components/ThemeSwitch";
import VideoSearchInput from "../../components/VideoSearchInput";

const HomeHeader = () => {
  return (
    <header className="bg-background flex h-[72] items-center gap-4 border-b px-16">
      <div className="flex flex-1 items-center">
        <HeaderLogo />
      </div>
      <div className="flex flex-1 justify-center">
        <VideoSearchInput />
      </div>
      <div className="flex flex-1 items-center justify-end gap-10">
        <ThemeSwitch />
        <AccountMenu />
      </div>
    </header>
  );
};

export default HomeHeader;
