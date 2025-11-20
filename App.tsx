import React, { useState } from 'react';
import { WizardStep, WizardData, RecommendationResponse } from './types';
import { getCarRecommendations } from './services/geminiService';
import { Header } from './components/Header';
import { ProgressBar } from './components/ProgressBar';
import { RecommendationCard } from './components/RecommendationCard';
import { Step1Budget } from './components/steps/Step1Budget';
import { Step2Usage } from './components/steps/Step2Usage';
import { Step3Passengers } from './components/steps/Step3Passengers';
import { Step4Features } from './components/steps/Step4Features';
import { Step5ParkingCOE } from './components/steps/Step5ParkingCOE';
import { Loader2, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

const INITIAL_DATA: WizardData = {
  monthlyBudget: 2000,
  carAge: '< 5 years',
  fuelType: 'Hybrid',
  usageFrequency: 'Daily',
  primaryPurpose: ['Work Commute'],
  drivingEnvironment: 'Urban (City)',
  adults: 1,
  children: 0,
  needsStroller: false,
  priorities: ['Fuel Efficiency'],
  parkingType: 'HDB',
  coeCategory: 'No Preference',
  considerUsed: true,
};

const App: React.FC = () => {
  const [step, setStep] = useState<WizardStep>(WizardStep.BUDGET);
  const [data, setData] = useState<WizardData>(INITIAL_DATA);
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateData = (newData: Partial<WizardData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const nextStep = () => {
    if (step < WizardStep.PARKING_COE) {
      setStep(step + 1);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (step > WizardStep.BUDGET) {
      setStep(step - 1);
    }
  };

  const handleSubmit = async () => {
    setStep(WizardStep.RESULTS);
    setIsLoading(true);
    setError(null);
    try {
      const result = await getCarRecommendations(data);
      setRecommendations(result);
    } catch (err) {
      setError("Something went wrong while fetching recommendations. Please try again.");
      setStep(WizardStep.PARKING_COE); // Go back to last step so they can retry
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestart = () => {
    setData(INITIAL_DATA);
    setRecommendations(null);
    setStep(WizardStep.BUDGET);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header />

      <main className="flex-grow w-full px-4 py-8 flex flex-col items-center">
        
        {/* Wizard Flow */}
        {step <= WizardStep.PARKING_COE && (
          <div className="w-full max-w-xl">
            <ProgressBar currentStep={step} totalSteps={5} />
            
            <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 min-h-[400px] flex flex-col justify-between animate-fade-in">
              <div>
                {step === WizardStep.BUDGET && <Step1Budget data={data} updateData={updateData} />}
                {step === WizardStep.USAGE && <Step2Usage data={data} updateData={updateData} />}
                {step === WizardStep.PASSENGERS && <Step3Passengers data={data} updateData={updateData} />}
                {step === WizardStep.FEATURES && <Step4Features data={data} updateData={updateData} />}
                {step === WizardStep.PARKING_COE && <Step5ParkingCOE data={data} updateData={updateData} />}
              </div>

              <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
                <button
                  onClick={prevStep}
                  disabled={step === 1}
                  className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${step === 1 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-600 hover:bg-slate-100'}`}
                >
                  <ChevronLeft size={16} className="mr-1" /> Back
                </button>
                <button
                  onClick={nextStep}
                  className="flex items-center px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-bold transition-transform transform hover:-translate-y-0.5 shadow-lg"
                >
                  {step === WizardStep.PARKING_COE ? 'See Recommendations' : 'Next'}
                  <ChevronRight size={16} className="ml-1" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {step === WizardStep.RESULTS && isLoading && (
          <div className="flex flex-col items-center justify-center py-20 space-y-6 text-center">
             <div className="relative">
              <div className="absolute inset-0 bg-blue-100 rounded-full animate-ping opacity-75"></div>
              <div className="bg-white p-4 rounded-full shadow-lg relative z-10">
                 <Loader2 className="animate-spin text-blue-600" size={48} />
              </div>
            </div>
            <div>
               <h3 className="text-xl font-bold text-slate-800">Consulting the AI Expert...</h3>
               <p className="text-slate-500 mt-2">Analyzing COE trends, depreciation, and your preferences.</p>
            </div>
          </div>
        )}

        {/* Results State */}
        {step === WizardStep.RESULTS && !isLoading && recommendations && (
          <div className="w-full max-w-5xl space-y-8 animate-fade-in-up">
             <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-3xl font-bold text-slate-900 mb-3">Your Recommendations</h2>
                <p className="text-slate-600 leading-relaxed">{recommendations.summary}</p>
             </div>

             {error && (
                <div className="bg-red-50 text-red-700 p-4 rounded-lg text-center">
                   {error}
                </div>
             )}

             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recommendations.recommendations.map((car, idx) => (
                  <RecommendationCard key={idx} car={car} index={idx} />
                ))}
             </div>

             <div className="flex justify-center pt-8">
                <button 
                  onClick={handleRestart}
                  className="flex items-center space-x-2 px-6 py-3 bg-white border border-slate-200 rounded-full text-slate-600 hover:text-blue-600 hover:border-blue-200 transition-all font-medium shadow-sm hover:shadow-md"
                >
                   <RotateCcw size={16} />
                   <span>Start New Consultation</span>
                </button>
             </div>
          </div>
        )}

      </main>
      
      <footer className="text-center py-6 text-xs text-slate-400">
         <p>SG Car Consultant AI &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default App;
