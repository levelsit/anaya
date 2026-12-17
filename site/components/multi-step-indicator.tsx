import clsx from "clsx";

type MultiStepIndicatorProps = {
  /** 1-based index of the current step */
  currentStep: number;
  /** Total number of steps in the flow */
  totalSteps: number;
  /** Optional extra classes on the outer wrapper */
  className?: string;
};

export function MultiStepIndicator({
  currentStep,
  totalSteps,
  className,
}: MultiStepIndicatorProps) {
  const safeTotal = Math.max(1, totalSteps);
  const safeCurrent = Math.min(Math.max(1, currentStep), safeTotal);

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      {Array.from({ length: safeTotal }).map((_, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === safeCurrent;
        const isCompleted = stepNumber < safeCurrent;

        return (
          <div
            key={stepNumber}
            className={clsx(
              "h-1.5 rounded-full flex-1 transition-colors duration-300",
              isCompleted || isActive
                ? "bg-alixia-violet"
                : "bg-deep-midnight-blue/10"
            )}
          />
        );
      })}
    </div>
  );
}

