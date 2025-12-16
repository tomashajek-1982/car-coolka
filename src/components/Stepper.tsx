import React from 'react';

interface StepperProps {
  currentStep: number;
  steps: string[];
  onStepClick?: (step: number) => void;
}

export const Stepper: React.FC<StepperProps> = ({ currentStep, steps, onStepClick }) => {
  return (
    <div className="relative mb-8 lg:mb-10 w-full">
      <div className="absolute top-4 left-0 right-0 h-px bg-gray-200 -z-10" />
      <ol className="flex items-center justify-between relative w-full">
        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;
          
          return (
            <React.Fragment key={index}>
              <li className="flex items-center flex-shrink-0">
                <div 
                  className="flex flex-col items-center cursor-pointer"
                  onClick={() => onStepClick && onStepClick(stepNumber)}
                >
                  <div
                    className={`flex items-center justify-center rounded-full text-sm font-semibold shadow-sm relative z-10 transition-colors ${
                      isActive
                        ? 'h-9 w-9 bg-gradient-to-r from-[#FF4B8B] via-[#A020F0] to-[#FF8A00] text-white'
                        : isCompleted
                        ? 'h-8 w-8 border-2 border-[#A020F0] bg-[#A020F0] text-white hover:bg-[#7A3FFF]'
                        : 'h-8 w-8 border border-gray-300 bg-white text-gray-500 hover:border-gray-400'
                    }`}
                  >
                    {isCompleted ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      stepNumber
                    )}
                  </div>
                  <span
                    className={`mt-2 text-xs tracking-wide whitespace-nowrap transition-colors ${
                      isActive ? 'font-semibold text-[#A020F0]' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {step}
                  </span>
                </div>
              </li>
              {index < steps.length - 1 && (
                <div className="flex-1 h-px bg-gray-200 mx-2" />
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </div>
  );
};

