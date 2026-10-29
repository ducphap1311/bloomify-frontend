// components
import GuestWrapper from "@/wrappers/GuestWrapper";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-muted/40 flex min-h-dvh items-center justify-center p-4">
      <GuestWrapper>{children}</GuestWrapper>
    </div>
  );
};

export default AuthLayout;
