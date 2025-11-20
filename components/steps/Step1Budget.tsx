import React from 'react';
import { WizardData } from '../../types';
import { DollarSign, Calendar, Fuel } from 'lucide-react';

interface Props {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
}

export const Step1Budget: React.FC<Props> = ({ data, updateData }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">Budget & Basics</h2>
        <p className="text-slate-500">Let's start with your financial comfort zone and preferred car type.</p>
      </div>

      {/* Budget Slider */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <label className="flex items-center text-slate-800 font-semibold">
            <DollarSign className="w-5 h-5 mr-2 text-blue-600" />
            Monthly Budget
          </label>
          <span className="text-2xl font-bold text-blue-600">${data.monthlyBudget}</span>
        </div>
        <input
          type="range"
          min="500"
          max="5000"
          step="100"
          value={data.monthlyBudget}
          onChange={(e) => updateData({ monthlyBudget: parseInt(e.target.value) })}
          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-xs text-slate-400 mt-2">
          <span>$500</span>
          <span>$2,500</span>
          <span>$5,000+</span>
        </div>
      </div>

      {/* Car Age */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <Calendar className="w-4 h-4 mr-2" /> Preferred Car Age
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['New', '< 5 years', '< 10 years'].map((opt) => (
            <button
              key={opt}
              onClick={() => updateData({ carAge: opt })}
              className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all
                ${data.carAge === opt 
                  ? 'border-blue-600 bg-blue-50 text-blue-700' 
                  : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center">
          <Fuel className="w-4 h-4 mr-2" /> Fuel Preference
        </label>
        <div className="grid grid-cols-3 gap-3">
          {['Petrol', 'Hybrid', 'Electric'].map((opt) => (
            <button
              key={opt}
              onClick={() => updateData({ fuelType: opt })}
              className={`py-3 px-4 rounded-lg border-2 text-sm font-medium transition-all
                ${data.fuelType === opt 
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
