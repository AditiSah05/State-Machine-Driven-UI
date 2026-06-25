import { motion } from 'motion/react';
import { CheckoutStep } from '../types';

interface CheckoutStepsProps {
  currentStep: CheckoutStep;
  onStepClick?: (step: CheckoutStep) => void;
  completedSteps: CheckoutStep[];
}

interface StepItem {
  id: CheckoutStep;
  label: string;
}

const STEPS: StepItem[] = [
  { id: 'cart', label: 'Cart' },
  { id: 'shipping', label: 'Shipping' },
  { id: 'payment', label: 'Payment' },
  { id: 'review', label: 'Review' },
  { id: 'success', label: 'Complete' }
];

export default function CheckoutSteps({ currentStep, onStepClick, completedSteps }: CheckoutStepsProps) {
  const currentIndex = STEPS.findIndex(step => step.id === currentStep);

  // Calculate progress percentage
  const progressPercent = (currentIndex / (STEPS.length - 1)) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto mb-12 px-4" id="checkout-steps-container">
      {/* Progress Bar Backing */}
      <div className="relative h-[2px] bg-[#E5E5E5] w-full rounded-full mb-4">
        {/* Animated Active Progress Line */}
        <motion.div
          className="absolute top-0 left-0 h-full bg-[#111111]"
          initial={{ width: '0%' }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />

        {/* Steps Nodes */}
        <div className="absolute top-1/2 left-0 w-full transform -translate-y-1/2 flex justify-between">
          {STEPS.map((step, idx) => {
            const isCompleted = completedSteps.includes(step.id);
            const isActive = currentStep === step.id;
            const isPast = idx < currentIndex;

            return (
              <div key={step.id} className="flex flex-col items-center">
                <button
                  id={`step-node-${step.id}`}
                  disabled={!isCompleted && !isActive && !isPast}
                  onClick={() => onStepClick && onStepClick(step.id)}
                  className={`
                    w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono border transition-all duration-300
                    ${isActive
                      ? 'bg-[#111111] text-[#FFFFFF] border-[#111111] font-bold shadow-md scale-110'
                      : isCompleted || isPast
                        ? 'bg-[#FFFFFF] text-[#111111] border-[#111111] hover:bg-[#F5F5F5] cursor-pointer'
                        : 'bg-[#FFFFFF] text-[#999999] border-[#E5E5E5] cursor-default'
                    }
                  `}
                >
                  {isCompleted || isPast ? (
                    <span className="text-[10px]">✓</span>
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Steps Labels */}
      <div className="flex justify-between px-1">
        {STEPS.map((step, idx) => {
          const isActive = currentStep === step.id;
          const isCompleted = completedSteps.includes(step.id) || idx < currentIndex;

          return (
            <div
              key={step.id}
              className={`text-center w-20 flex flex-col items-center transition-colors duration-300`}
            >
              <span
                className={`
                  text-[11px] font-mono tracking-wider uppercase mt-2
                  ${isActive
                    ? 'text-[#111111] font-semibold'
                    : isCompleted
                      ? 'text-[#666666]'
                      : 'text-[#999999]'
                  }
                `}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
