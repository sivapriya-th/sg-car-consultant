import React from 'react';
import { WizardData } from '../../types';
import { Star } from 'lucide-react';

interface Props {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
}

const FEATURES = [
  "High Safety Rating",
  "Large Boot Space",
  "Fuel Efficiency",
  "Low Depreciation",
  "Tech / CarPlay",
  "Parking Assist",
  "Sunroof",
  "Leather Seats",
  "Sporty Performance"
];

export const Step4Features: React.FC<Props> = ({ data, updateData }) => {
  const toggleFeature = (feat: string) => {
    const current = data.priorities;
    if (current.includes(feat)) {
      updateData({ priorities: current.filter(p => p !== feat) });
    } else {
      updateData({ priorities: [...current, feat] });
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">Key Features</h2>
        <p className="text-slate-500">What matters most to you in a vehicle?</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {FEATURES.map((feat) => (
          <button
            key={feat}
            onClick={() => toggleFeature(feat)}
            className={`p-4 rounded-xl border-2 text-sm font-medium transition-all flex flex-col items-center justify-center text-center h-24
              ${data.priorities.includes(feat)
                ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm' 
                : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'}`}
          >
            <Star 
              className={`mb-2 w-5 h-5 ${data.priorities.includes(feat) ? 'fill-blue-600 text-blue-600' : 'text-slate-300'}`} 
            />
            {feat}
          </button>
        ))}
      </div>

      <p className="text-center text-xs text-slate-400 italic">Select as many as apply.</p>
    </div>
  );
};
