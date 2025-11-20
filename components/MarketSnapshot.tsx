import React from 'react';
import { TrendingUp, Info, AlertTriangle, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface Props {
  content: string;
  onNext: () => void;
  isLoading: boolean;
}

export const MarketSnapshot: React.FC<Props> = ({ content, onNext, isLoading }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center space-x-3">
          <TrendingUp className="text-blue-600" size={20} />
          <h2 className="font-semibold text-slate-800">Market Snapshot: Singapore</h2>
        </div>
        
        <div className="p-6 prose prose-slate prose-sm max-w-none text-slate-600 leading-relaxed">
          {isLoading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-3/4"></div>
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
              <div className="h-20 bg-slate-100 rounded w-full mt-4"></div>
            </div>
          ) : (
            <ReactMarkdown components={{
                ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-2 my-4" {...props} />,
                li: ({node, ...props}) => <li className="pl-1" {...props} />,
                strong: ({node, ...props}) => <span className="font-bold text-slate-800" {...props} />
            }}>
              {content}
            </ReactMarkdown>
          )}
        </div>

        {!isLoading && (
          <div className="p-4 bg-blue-50 border-t border-blue-100 flex items-start space-x-3">
             <Info className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
             <p className="text-sm text-blue-800">
               <strong>Consultant Note:</strong> Understanding "Annual Depreciation" is crucial. A cheaper list price doesn't always mean a cheaper car to own over 5-10 years.
             </p>
          </div>
        )}
      </div>

      {!isLoading && (
        <div className="flex justify-end">
          <button
            onClick={onNext}
            className="group flex items-center space-x-2 bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <span>Begin Needs Analysis</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      )}
    </div>
  );
};
