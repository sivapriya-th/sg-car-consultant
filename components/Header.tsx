import React from 'react';
import { CarFront, MapPin } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2 text-slate-800">
          <div className="p-2 bg-blue-600 rounded-lg text-white">
            <CarFront size={24} />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">SG Car Consultant</h1>
            <p className="text-xs text-slate-500 font-medium">AI-Powered Advisor</p>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
          <MapPin size={12} />
          <span>Singapore Market</span>
        </div>
      </div>
    </header>
  );
};
