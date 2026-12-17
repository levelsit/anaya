interface Step {
    id: number;
    name: string;
}

interface ProgressBarProps {
    steps: Step[];
    currentStep: number;
}

export default function ProgressBar({ steps, currentStep }: ProgressBarProps) {
    const progressPercentage = (currentStep / steps.length) * 100;

    return (
        <div className="py-4 md:py-6">
            <div className="max-w-7xl mx-auto px-4">
                {/* Mobile: Show only current step info */}
                <div className="md:hidden mb-4">
                    <div className="flex items-center justify-center gap-3">
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                                "bg-brand-light-purple text-white"
                            }`}
                        >
                            <span className="text-base font-montserrat font-semibold">
                                {currentStep}
                            </span>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-montserrat font-semibold text-brand-light-purple">
                                {steps.find(s => s.id === currentStep)?.name}
                            </p>
                            <p className="text-xs font-poppins text-gray-600">
                                Step {currentStep} of {steps.length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Desktop: Show all steps */}
                <div className="hidden md:flex items-center justify-between gap-2 lg:gap-4">
                    {steps.map((step) => {
                        const isActive = step.id === currentStep;
                        const isCompleted = step.id < currentStep;

                        return (
                            <div key={step.id} className="flex items-center flex-shrink-0">
                                <div className="flex flex-col items-center">
                                    <div
                                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                            isActive
                                                ? "bg-brand-light-purple text-white"
                                                : isCompleted
                                                ? "bg-brand-light-purple text-white"
                                                : "text-brand-light-purple border-2 border-brand-light-purple"
                                        }`}
                                    >
                                        <span className="text-sm font-montserrat font-semibold">
                                            {step.id}
                                        </span>
                                    </div>
                                    <span
                                        className={`mt-2 text-xs lg:text-sm font-montserrat font-medium whitespace-nowrap ${
                                            isActive
                                                ? "text-brand-light-purple"
                                                : isCompleted
                                                ? "text-brand-light-purple"
                                                : "text-brand-dark-purple"
                                        }`}
                                    >
                                        {step.name}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                </div>
                
                {/* Progress Bar */}
                <div className="mt-4 md:mt-6">
                    <div className="w-full bg-gray-200 rounded-full h-2 md:h-2.5 overflow-hidden">
                        <div
                            className="bg-gradient-to-r from-brand-light-purple to-brand-dark-purple h-full rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${progressPercentage}%` }}
                        />
                    </div>
                    <div className="flex justify-between items-center mt-2">
                        <span className="text-xs md:text-sm font-poppins text-gray-600">
                            Step {currentStep} of {steps.length}
                        </span>
                        <span className="text-xs md:text-sm font-poppins font-semibold text-brand-light-purple">
                            {Math.round(progressPercentage)}%
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
