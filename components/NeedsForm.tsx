import React, { useState } from 'react';
import { UserProfile } from '../types';
import { DollarSign, Users, Fuel, Car, Calendar, Map, ArrowRight, BatteryCharging } from 'lucide-react';

interface Props {
  onSubmit: (profile: UserProfile) => void;
  isSubmitting: boolean;
}

const PREFERENCES = ["SUV", "Sedan", "MPV", "Hatchback", "Coupe/Sport"];

export const NeedsForm: React.FC<Props> = ({ onSubmit, isSubmitting }) => {
  const [profile, setProfile] = useState<UserProfile>({
    budget: '',
    monthlyDepreciation: '',
    usage: 'Daily Commute',
    mileage: '15,000 km/yr',
    occupancy: 'Single/Couple',
    preferences: [],
    propulsion: 'Hybrid',
    homeCharging: false,
    condition: 'Used (PARF)',
    malaysiaDriving: 'Occasional (JB Shopping)'
  });

  const handlePreferenceToggle = (pref: string) => {
    setProfile(prev => {
      if (prev.preferences.includes(pref)) {
        return { ...prev, preferences: prev.preferences.filter(p => p !== pref) };
      }
      if (prev.preferences.length >= 2) return prev; // Max 2
      return { ...prev, preferences: [...prev.preferences, pref] };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-fade-in pb-12">
      
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
          <DollarSign className="mr-2 text-blue-600" size={20} /> Financials
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Max Budget (Total Price)</label>
            <input 
              type="text" 
              placeholder="e.g. $150k, or No limit"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={profile.budget}
              onChange={e => setProfile({...profile, budget: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Comfortable Monthly Depreciation</label>
            <input 
              type="text" 
              placeholder="e.g. $1.2k - $1.5k/mth"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              value={profile.monthlyDepreciation}
              onChange={e => setProfile({...profile, monthlyDepreciation: e.target.value})}
              required
            />
            <p className="text-xs text-slate-400 mt-1">Crucial for SG market calculations.</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
          <Car className="mr-2 text-blue-600" size={20} /> Usage & Type
        </h3>
        <div className="grid grid-cols-1 gap-6">
           {/* Preferences */}
           <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Body Style (Select up to 2)</label>
            <div className="flex flex-wrap gap-3">
              {PREFERENCES.map(pref => (
                <button
                  key={pref}
                  type="button"
                  onClick={() => handlePreferenceToggle(pref)}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                    profile.preferences.includes(pref)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-slate-600 border-slate-300 hover:border-blue-400'
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Primary Usage</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                value={profile.usage}
                onChange={e => setProfile({...profile, usage: e.target.value})}
              >
                <option>Daily Commute (CBD/City)</option>
                <option>Daily Commute (Highway)</option>
                <option>Weekend Family Car</option>
                <option>PHV / Grab</option>
                <option>Sales / High Mileage</option>
              </select>
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Annual Mileage Estimate</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                value={profile.mileage}
                onChange={e => setProfile({...profile, mileage: e.target.value})}
              >
                <option>Low (Under 10k km)</option>
                <option>Average (12k - 18k km)</option>
                <option>High (20k - 30k km)</option>
                <option>Very High (30k+ km)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center">
          <Fuel className="mr-2 text-blue-600" size={20} /> Tech & Requirements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Propulsion Preference</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                value={profile.propulsion}
                onChange={e => setProfile({...profile, propulsion: e.target.value})}
              >
                <option value="Any">Open to suggestions</option>
                <option value="Petrol">Petrol (ICE) Only</option>
                <option value="Hybrid">Hybrid (Self-Charging)</option>
                <option value="EV">Electric Vehicle (EV)</option>
              </select>
           </div>
           
           <div className="flex items-center space-x-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
              <BatteryCharging className={profile.homeCharging ? "text-green-600" : "text-slate-400"} />
              <div className="flex-1">
                <label className="block text-sm font-medium text-slate-700">Home Charging Access?</label>
                <p className="text-xs text-slate-500">Do you have a personal charger?</p>
              </div>
              <input 
                type="checkbox"
                className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                checked={profile.homeCharging}
                onChange={e => setProfile({...profile, homeCharging: e.target.checked})}
              />
           </div>

           <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">New or Used?</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                value={profile.condition}
                onChange={e => setProfile({...profile, condition: e.target.value})}
              >
                <option>Brand New</option>
                <option>Used (Less than 3 years old)</option>
                <option>Used (PARF - less than 10 years)</option>
                <option>COE Car (Older than 10 years)</option>
              </select>
           </div>

           <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Driving to Malaysia (JB/North)?</label>
              <select 
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                value={profile.malaysiaDriving}
                onChange={e => setProfile({...profile, malaysiaDriving: e.target.value})}
              >
                <option>Never</option>
                <option>Occasional (JB Shopping/Food)</option>
                <option>Frequent (Monthly trips)</option>
                <option>Long Distance (KL/Penang/Ipoh)</option>
              </select>
           </div>

           <div className="md:col-span-2">
             <label className="block text-sm font-medium text-slate-700 mb-1">Occupancy (Passengers)</label>
             <input 
                type="text" 
                placeholder="e.g. Family of 4 with toddler, or Just myself + partner"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                value={profile.occupancy}
                onChange={e => setProfile({...profile, occupancy: e.target.value})}
                required
              />
           </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 w-full md:w-auto justify-center"
        >
          {isSubmitting ? (
            <span>Analyzing Market...</span>
          ) : (
            <>
              <span>Get Expert Recommendations</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>

    </form>
  );
};
