import { useEffect, useState } from 'react';

type IUseStepsProps<T> = {
  steps: T[];
  startIndex?: number;
  nextStepCb?: (reason?: string) => void;
  prevStepCb?: (reason?: string) => void;
};

function useSteps<T>({ steps, nextStepCb, prevStepCb, startIndex }: IUseStepsProps<T>) {
  const [currentStepIndex, setCurrentStepIndex] = useState(startIndex ?? 0);
  const [currentStep, setCurrentStep] = useState<T>(steps[0]);

  const nextStep = (reason?: string) => {
    if (currentStepIndex === steps.length - 1) return;
    setCurrentStepIndex((x) => ++x);
    nextStepCb?.(reason);
  };

  const prevStep = (reason?: string) => {
    if (currentStepIndex === 0) return;
    setCurrentStepIndex((x) => --x);
    prevStepCb?.(reason);
  };

  useEffect(() => setCurrentStep(steps[currentStepIndex]), [currentStepIndex]);

  return { currentStep, nextStep, prevStep, index: currentStepIndex, isLast: currentStepIndex === steps.length, isFirst: currentStepIndex === 0 };
}

export default useSteps;