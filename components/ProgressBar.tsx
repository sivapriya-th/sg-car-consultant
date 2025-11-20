import React from 'react';

interface Props {
  currentStep: number;
  totalSteps: number;
}

export const ProgressBar: React.FC<Props> = ({ currentStep, totalSteps }) => {
  const percentage = Math.min(100, Math.max(0, ((currentStep - 1) / (totalSteps - 1)) * 100));

  return (
    <div className="w-full max-w-3xl mx-auto mb-8">
      <div className="flex justify-between text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wider">
        <span>Start</span>
        <span>Preferences</span>
        <span>Finish</span>
      </div>
      <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-blue-600 transition-all duration-500 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
