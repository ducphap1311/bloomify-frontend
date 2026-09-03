// dataSources
import { STEP_CONTENT } from "@/dataSources/ForgotPassword";
import { EForgotPasswordStep } from "@/dataSources/ForgotPassword/enum";

const StepHeader = ({
  step,
  suffix
}: {
  step: EForgotPasswordStep;
  suffix?: React.ReactNode;
}) => {
  const { title, description } = STEP_CONTENT[step];

  return (
    <div className="space-y-1 text-center">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-muted-foreground text-sm">
        {description} {suffix}
      </p>
    </div>
  );
};

export default StepHeader;
