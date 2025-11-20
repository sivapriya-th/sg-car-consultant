import React from 'react';
import { WizardData } from '../../types';
import { Building, FileText, History } from 'lucide-react';

interface Props {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
}

export const Step5ParkingCOE: React.FC<Props> = ({ data, updateData }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">Final Details</h2>
        <p className="text-slate-500">A few Singapore-specific checks before we begin.</p>
      </div>

      {/* Parking */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <Building className="w-4 h-4 mr-2" /> Parking Location
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['HDB', 'Condo', 'Landed'].map((opt) => (
            <button
              key={opt}
              onClick={() => updateData({ parkingType: opt })}
              className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all
                ${data.parkingType === opt 
                  ? 'border-blue-600 bg-blue-50 text-blue-700' 
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'}`}
            >
              {opt}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-400 mt-2">Affects EV charging recommendations.</p>
      </div>

      {/* COE */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <FileText className="w-4 h-4 mr-2" /> COE Category Preference
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['Cat A', 'Cat B', 'No Preference'].map((opt) => (
            <button
              key={opt}
              onClick={() => updateData({ coeCategory: opt })}
              className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all
                ${data.coeCategory === opt 
                  ? 'border-blue-600 bg-blue-50 text-blue-700' 
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Used Car */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
        <div>
          <label className="block text-sm font-semibold text-slate-700 flex items-center">
             <History className="w-4 h-4 mr-2" /> Consider Used Cars?
          </label>
          <p className="text-xs text-slate-500 mt-1">Can save on depreciation significantly.</p>
        </div>
        <div className="flex space-x-2">
           <button
             onClick={() => updateData({ considerUsed: true })}
             className={`px-4 py-2 rounded-lg text-sm font-medium border ${data.considerUsed ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-300'}`}
           >
             Yes
           </button>
           <button
             onClick={() => updateData({ considerUsed: false })}
             className={`px-4 py-2 rounded-lg text-sm font-medium border ${!data.considerUsed ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-600 border-slate-300'}`}
           >
             No
           </button>
        </div>
      </div>
    </div>
  );
};
