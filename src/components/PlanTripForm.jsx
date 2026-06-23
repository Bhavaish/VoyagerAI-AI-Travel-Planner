import React, { useState } from 'react';
import { 
  MapPin, 
  Calendar, 
  Users, 
  Wallet, 
  Sparkles, 
  Compass, 
  ChevronRight, 
  ChevronLeft,
  Flame,
  Sun,
  Palette,
  Utensils,
  Trees
} from 'lucide-react';

const interestCategories = [
  { id: 'Adventure', label: 'Adventure & Sport', icon: Flame, desc: 'Hiking, climbing, rafting', color: 'border-rose-200 hover:border-rose-500 bg-rose-50/20 text-rose-700' },
  { id: 'Relaxation', label: 'Relaxation & Spa', icon: Sun, desc: 'Beaches, hot springs, yoga', color: 'border-sky-200 hover:border-sky-500 bg-sky-50/20 text-sky-700' },
  { id: 'Culture', label: 'Culture & Art', icon: Palette, desc: 'Museums, historical sites, tours', color: 'border-purple-200 hover:border-purple-500 bg-purple-50/20 text-purple-700' },
  { id: 'Foodie', label: 'Food & Gastronomy', icon: Utensils, desc: 'Local eats, street food, fine dining', color: 'border-amber-200 hover:border-amber-500 bg-amber-50/20 text-amber-700' },
  { id: 'Nature', label: 'Nature & Wildlife', icon: Trees, desc: 'National parks, forests, viewing', color: 'border-emerald-200 hover:border-emerald-500 bg-emerald-50/20 text-emerald-700' },
];

const presetDestinations = [
  'Tokyo, Japan',
  'Paris, France',
  'Santorini, Greece',
  'Banff, Canada',
  'Bali, Indonesia',
  'Rome, Italy',
];

export default function PlanTripForm({ onTripGenerated }) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Analyzing travel parameters...');

  // Form State
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('2026-07-15');
  const [endDate, setEndDate] = useState('2026-07-20');
  const [travelers, setTravelers] = useState(2);
  const [budget, setBudget] = useState(3000);
  const [selectedInterests, setSelectedInterests] = useState([]);

  // Input errors
  const [errors, setErrors] = useState({});

  const handleInterestToggle = (id) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter(i => i !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!destination.trim()) newErrors.destination = 'Destination is required';
      if (!startDate) newErrors.startDate = 'Start date is required';
      if (!endDate) newErrors.endDate = 'End date is required';
      if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
        newErrors.endDate = 'End date must be after start date';
      }
    }
    if (step === 2) {
      if (travelers <= 0) newErrors.travelers = 'Must be at least 1 traveler';
      if (budget <= 0) newErrors.budget = 'Budget must be greater than 0';
    }
    if (step === 3) {
      if (selectedInterests.length === 0) newErrors.interests = 'Please select at least one interest';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setLoading(true);
    
    // Simulate multi-stage AI itinerary generation progress
    setTimeout(() => setLoadingMessage('Curating premium hotel selections...'), 800);
    setTimeout(() => setLoadingMessage('Structuring day-by-day timetable routes...'), 1600);
    setTimeout(() => {
      // Calculate diff days
      const sDate = new Date(startDate);
      const eDate = new Date(endDate);
      const diffTime = Math.abs(eDate - sDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 5;

      const tripData = {
        destination,
        startDate,
        endDate,
        days: diffDays,
        travelers,
        budget,
        interests: selectedInterests.length > 0 ? selectedInterests : ['Adventure', 'Culture']
      };
      
      setLoading(false);
      onTripGenerated(tripData);
    }, 2500);
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-6 text-center animate-fade-in-up py-12">
        <div className="relative">
          <div className="h-20 w-20 border-4 border-sky-100 border-t-sky-500 rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Compass className="h-8 w-8 text-sky-500 animate-pulse" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-slate-900 flex items-center justify-center space-x-2">
            <Sparkles className="h-5 w-5 text-amber-500 animate-spin-slow" />
            <span>VoyagerAI is at work</span>
          </h3>
          <p className="text-sm text-slate-500 font-semibold">{loadingMessage}</p>
        </div>

        {/* Shimmer layout simulation */}
        <div className="w-full max-w-md bg-white border border-slate-100 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="h-6 w-2/3 shimmer-bg rounded-lg" />
          <div className="h-4 w-1/2 shimmer-bg rounded-lg" />
          <div className="border-t border-slate-50 my-2 pt-2 space-y-2">
            <div className="h-10 w-full shimmer-bg rounded-xl" />
            <div className="h-10 w-full shimmer-bg rounded-xl" />
            <div className="h-10 w-full shimmer-bg rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-100/50 p-6 sm:p-8 animate-fade-in-up">
      {/* Step indicators */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className={`h-8 w-8 rounded-xl font-bold text-xs flex items-center justify-center ${step >= 1 ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-400'}`}>1</div>
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">Details</span>
        </div>
        <div className="h-0.5 w-10 bg-slate-100 flex-grow mx-2" />
        <div className="flex items-center space-x-2">
          <div className={`h-8 w-8 rounded-xl font-bold text-xs flex items-center justify-center ${step >= 2 ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-400'}`}>2</div>
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">Preferences</span>
        </div>
        <div className="h-0.5 w-10 bg-slate-100 flex-grow mx-2" />
        <div className="flex items-center space-x-2">
          <div className={`h-8 w-8 rounded-xl font-bold text-xs flex items-center justify-center ${step >= 3 ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-400'}`}>3</div>
          <span className="text-xs font-bold text-slate-500 hidden sm:inline">Interests</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} id="plan-trip-form" className="space-y-6">
        
        {/* STEP 1: Destination & Dates */}
        {step === 1 && (
          <div className="space-y-5 animate-fade-in-up">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Where are you traveling next?</h2>
              <p className="text-xs text-slate-500 mt-1">Enter a destination or select from our popular options below.</p>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Destination</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <MapPin className="h-5 w-5" />
                </div>
                <input
                  id="form-destination-input"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className={`block w-full pl-11 pr-4 py-3 border rounded-xl bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-sky-500 outline-none text-sm transition-all text-slate-900 ${errors.destination ? 'border-rose-300' : 'border-slate-200'}`}
                  placeholder="e.g. Tokyo, Japan"
                />
              </div>
              {errors.destination && <p className="text-xs text-rose-500 font-semibold">{errors.destination}</p>}
            </div>

            {/* Quick Presets row */}
            <div className="flex flex-wrap gap-2 pt-1">
              {presetDestinations.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setDestination(preset)}
                  className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition-all ${destination === preset ? 'bg-sky-500 border-sky-500 text-white shadow-md shadow-sky-500/10' : 'border-slate-200 hover:border-slate-300 text-slate-600 bg-white'}`}
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Dates row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Start Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <input
                    id="form-start-date"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-sky-500 outline-none text-sm transition-all text-slate-900"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">End Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <input
                    id="form-end-date"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className={`block w-full pl-11 pr-4 py-3 border rounded-xl bg-slate-50/50 focus:bg-white focus:ring-2 focus:ring-sky-500 outline-none text-sm transition-all text-slate-900 ${errors.endDate ? 'border-rose-300' : 'border-slate-200'}`}
                  />
                </div>
                {errors.endDate && <p className="text-xs text-rose-500 font-semibold">{errors.endDate}</p>}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Travelers & Budget */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in-up">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Tell us about your budget & crew</h2>
              <p className="text-xs text-slate-500 mt-1">This helps the AI customize expenses and local transport.</p>
            </div>

            {/* Travelers counter */}
            <div className="bg-slate-50/60 p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900">Number of Travelers</h4>
                <p className="text-xs text-slate-500 mt-0.5">How many explorers are going?</p>
              </div>
              <div className="flex items-center space-x-3.5">
                <button
                  type="button"
                  onClick={() => setTravelers(Math.max(1, travelers - 1))}
                  className="h-9 w-9 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 bg-white flex items-center justify-center font-bold transition-colors"
                >
                  -
                </button>
                <span id="form-traveler-count" className="w-6 text-center font-extrabold text-slate-900 text-base">{travelers}</span>
                <button
                  type="button"
                  onClick={() => setTravelers(travelers + 1)}
                  className="h-9 w-9 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-600 bg-white flex items-center justify-center font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Budget slide/input */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Total Travel Budget</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Estimated limit in USD.</p>
                </div>
                <span className="text-xl font-extrabold text-sky-600 bg-sky-50 px-3.5 py-1.5 rounded-xl border border-sky-100">
                  ${budget.toLocaleString()}
                </span>
              </div>
              <div className="relative pt-2">
                <input
                  id="form-budget-range"
                  type="range"
                  min="500"
                  max="10000"
                  step="250"
                  value={budget}
                  onChange={(e) => setBudget(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-500"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-2">
                  <span>$500</span>
                  <span>$5,000</span>
                  <span>$10,000+</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Travel Interests */}
        {step === 3 && (
          <div className="space-y-5 animate-fade-in-up">
            <div>
              <h2 className="text-xl font-bold text-slate-900">What are your main travel goals?</h2>
              <p className="text-xs text-slate-500 mt-1">Select all categories that interest you.</p>
            </div>

            {errors.interests && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2.5 rounded-xl text-xs font-semibold">
                {errors.interests}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {interestCategories.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedInterests.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleInterestToggle(item.id)}
                    className={`flex items-start text-left p-4 rounded-2xl border transition-all ${
                      isSelected 
                        ? 'border-sky-500 bg-sky-50/20 ring-1 ring-sky-500' 
                        : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/50 bg-white'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl shrink-0 mr-3.5 ${
                      isSelected ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-500'
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.label}</h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Nav button bar */}
        <div className="flex justify-between items-center pt-6 border-t border-slate-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-5 py-3 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-sm flex items-center space-x-2 transition-all bg-white"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
              id="form-next-btn"
              className="px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-sm flex items-center space-x-2 shadow-lg shadow-sky-500/10 hover:shadow-sky-500/20 transition-all ml-auto"
            >
              <span>Continue</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="submit"
              id="form-submit-btn"
              className="px-6 py-3.5 bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-700 hover:to-sky-600 text-white font-bold rounded-xl text-sm flex items-center space-x-2 shadow-lg shadow-sky-500/15 hover:shadow-sky-500/30 hover:scale-[1.01] transition-all ml-auto"
            >
              <span>Generate AI Plan</span>
              <Sparkles className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
