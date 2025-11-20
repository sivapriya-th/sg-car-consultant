import React from 'react';
import { CarRecommendation } from '../types';
import { Check, X, DollarSign, Fuel } from 'lucide-react';

interface Props {
  car: CarRecommendation;
  index: number;
}

export const RecommendationCard: React.FC<Props> = ({ car, index }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-200 flex flex-col h-full transform transition-all hover:shadow-xl">
      {/* Header */}
      <div className={`p-4 border-b border-slate-100 ${index === 0 ? 'bg-blue-50' : 'bg-white'}`}>
        <div className="flex justify-between items-start">
          <div>
             <span className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-1 block">Option {index + 1}</span>
             <h3 className="text-xl font-bold text-slate-800 leading-tight">{car.modelName}</h3>
          </div>
        </div>
      </div>

      <div className="p-5 flex-grow flex flex-col space-y-4">
        {/* Reason */}
        <p className="text-sm text-slate-600 italic border-l-2 border-blue-400 pl-3">
          "{car.reason}"
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-50 p-3 rounded-lg">
            <div className="flex items-center text-slate-500 text-xs mb-1">
              <DollarSign size={12} className="mr-1" /> Annual Depre.
            </div>
            <div className="font-semibold text-slate-900 text-sm">{car.estimatedDepreciation}</div>
          </div>
          <div className="bg-slate-50 p-3 rounded-lg">
             <div className="flex items-center text-slate-500 text-xs mb-1">
              <Fuel size={12} className="mr-1" /> Eff. & Tax
            </div>
            <div className="font-semibold text-slate-900 text-sm">{car.fuelAndTax}</div>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          {/* Pros */}
          <div>
            <h4 className="text-xs font-bold text-green-700 uppercase tracking-wide mb-2">Why it works in SG</h4>
            <ul className="space-y-2">
              {car.pros.map((pro, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <Check size={16} className="text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div>
            <h4 className="text-xs font-bold text-red-700 uppercase tracking-wide mb-2">Trade-offs</h4>
            <ul className="space-y-2">
              {car.cons.map((con, i) => (
                <li key={i} className="flex items-start text-sm text-slate-600">
                  <X size={16} className="text-red-500 mr-2 flex-shrink-0 mt-0.5" />
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
