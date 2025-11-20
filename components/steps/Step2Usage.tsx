import React from 'react';
import { WizardData } from '../../types';
import { Gauge, Briefcase, MapPin } from 'lucide-react';

interface Props {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
}

export const Step2Usage: React.FC<Props> = ({ data, updateData }) => {
  const togglePurpose = (purpose: string) => {
    const current = data.primaryPurpose;
    if (current.includes(purpose)) {
      updateData({ primaryPurpose: current.filter(p => p !== purpose) });
    } else {
      updateData({ primaryPurpose: [...current, purpose] });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">Usage Pattern</h2>
        <p className="text-slate-500">How will you use the car on a day-to-day basis?</p>
      </div>

      {/* Frequency */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <Gauge className="w-4 h-4 mr-2" /> Usage Frequency
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['Daily', 'Weekly', 'Occasionally'].map((opt) => (
            <button
              key={opt}
              onClick={() => updateData({ usageFrequency: opt })}
              className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all
                ${data.usageFrequency === opt 
                  ? 'border-blue-600 bg-blue-50 text-blue-700' 
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Purpose */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <Briefcase className="w-4 h-4 mr-2" /> Primary Purpose (Select all that apply)
        </label>
        <div className="grid grid-cols-2 gap-3">
          {['Work Commute', 'Family Transport', 'Leisure', 'Business'].map((opt) => (
            <button
              key={opt}
              onClick={() => togglePurpose(opt)}
              className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all flex items-center justify-center
                ${data.primaryPurpose.includes(opt)
                  ? 'border-blue-600 bg-blue-50 text-blue-700' 
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Driving Environment */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <MapPin className="w-4 h-4 mr-2" /> Driving Environment
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['Urban (City)', 'Highway', 'Mixed'].map((opt) => (
            <button
              key={opt}
              onClick={() => updateData({ drivingEnvironment: opt })}
              className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all
                ${data.drivingEnvironment === opt 
                  ? 'border-blue-600 bg-blue-50 text-blue-700' 
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
