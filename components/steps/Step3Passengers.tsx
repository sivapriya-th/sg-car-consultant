import React from 'react';
import { WizardData } from '../../types';
import { Users, User, Baby } from 'lucide-react';

interface Props {
  data: WizardData;
  updateData: (data: Partial<WizardData>) => void;
}

export const Step3Passengers: React.FC<Props> = ({ data, updateData }) => {
  const updateCount = (field: 'adults' | 'children', delta: number) => {
    const newVal = Math.max(0, data[field] + delta);
    updateData({ [field]: newVal });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-900">Passengers</h2>
        <p className="text-slate-500">Who will be riding with you most of the time?</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        {/* Adults */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg mr-4">
              <User size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Adults</h3>
              <p className="text-xs text-slate-500">Driver included</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => updateCount('adults', -1)}
              className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-bold"
            >
              -
            </button>
            <span className="text-xl font-bold text-slate-800 w-4 text-center">{data.adults}</span>
            <button 
              onClick={() => updateCount('adults', 1)}
              className="w-10 h-10 rounded-full border border-blue-600 bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 font-bold"
            >
              +
            </button>
          </div>
        </div>

        <div className="h-px bg-slate-100"></div>

        {/* Children */}
        <div className="flex items-center justify-between">
           <div className="flex items-center">
            <div className="p-2 bg-pink-100 text-pink-600 rounded-lg mr-4">
              <Baby size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">Children</h3>
              <p className="text-xs text-slate-500">Require car seats?</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => updateCount('children', -1)}
              className="w-10 h-10 rounded-full border border-slate-300 flex items-center justify-center text-slate-600 hover:bg-slate-100 font-bold"
            >
              -
            </button>
            <span className="text-xl font-bold text-slate-800 w-4 text-center">{data.children}</span>
            <button 
              onClick={() => updateCount('children', 1)}
              className="w-10 h-10 rounded-full border border-blue-600 bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 font-bold"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Stroller Checkbox */}
      <label className="flex items-center p-4 bg-slate-50 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-100 transition-colors">
        <input 
          type="checkbox" 
          checked={data.needsStroller}
          onChange={(e) => updateData({ needsStroller: e.target.checked })}
          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300 mr-3"
        />
        <span className="text-slate-700 font-medium">I need boot space for a stroller / pram</span>
      </label>
    </div>
  );
};
