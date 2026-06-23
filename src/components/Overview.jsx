import React from 'react';
import { 
  Calendar, 
  MapPin, 
  Wallet, 
  Compass, 
  CloudSun, 
  Lightbulb, 
  TrendingUp, 
  ChevronRight,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Overview({ user, currentTrip, onQuickLoadTrip, setActiveTab }) {
  // Mock statistics
  const stats = [
    { name: 'Total Journeys', value: currentTrip ? '4' : '3', change: '+1 this month', icon: Compass, color: 'text-sky-600 bg-sky-50 border-sky-100' },
    { name: 'Total Days Away', value: currentTrip ? `${14 + parseInt(currentTrip.days || 5)}` : '14', change: 'Across all trips', icon: Calendar, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { name: 'Budget Allocated', value: currentTrip ? `$${(3800 + parseInt(currentTrip.budget || 2000)).toLocaleString()}` : '$3,800', change: 'Avg. $1,260 / trip', icon: Wallet, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    { name: 'Places Discovered', value: currentTrip ? '9' : '7', change: '3 continents', icon: MapPin, color: 'text-amber-600 bg-amber-50 border-amber-100' },
  ];

  // Presets that can be quick-loaded to showcase the app instantly
  const popularPresets = [
    {
      id: 'tokyo-adventure',
      destination: 'Tokyo, Japan',
      days: 5,
      budget: 2500,
      interests: ['Culture', 'Foodie', 'Adventure'],
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=300&q=80',
      tagline: 'Neon skylines and ancient temples.'
    },
    {
      id: 'santorini-retreat',
      destination: 'Santorini, Greece',
      days: 4,
      budget: 3200,
      interests: ['Relaxation', 'Romance', 'Nature'],
      image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=300&q=80',
      tagline: 'Sunset views over whitewashed cliffs.'
    },
    {
      id: 'banff-exploration',
      destination: 'Banff National Park, Canada',
      days: 6,
      budget: 1800,
      interests: ['Adventure', 'Nature', 'Hiking'],
      image: 'https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=300&q=80',
      tagline: 'Glacial lakes and majestic mountains.'
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Welcome Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-900 text-white p-6 sm:p-8 shadow-xl">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-sky-500/20 via-transparent to-transparent pointer-events-none" />
        <div className="absolute -bottom-10 right-10 w-48 h-48 bg-sky-600 rounded-full filter blur-3xl opacity-30 pointer-events-none" />
        <div className="absolute -top-10 right-1/3 w-48 h-48 bg-amber-400 rounded-full filter blur-3xl opacity-20 pointer-events-none" />

        <div className="relative max-w-2xl space-y-4">
          <div className="inline-flex items-center space-x-1 bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full text-xs font-semibold border border-sky-500/30">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>Ready for Departure</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mt-0">Welcome, {user?.name || 'Explorer'}!</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Where does your next chapter begin? Initialize a fresh itinerary from scratch, or choose one of our high-quality pre-designed templates below to inspect the AI capabilities.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setActiveTab('plan-trip')}
              className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-5 py-3 rounded-xl shadow-lg shadow-sky-500/10 hover:shadow-sky-500/25 transition-all text-sm inline-flex items-center space-x-2"
            >
              <span>Plan a New Journey</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center space-x-4">
              <div className={`p-3 rounded-xl border ${stat.color} shrink-0`}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{stat.name}</p>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{stat.value}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Active Trip / Weather / Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Active Trip / Left Section (2 cols on large screen) */}
        <div className="lg:col-span-2 space-y-6">
          {currentTrip ? (
            <div className="bg-white p-6 rounded-3xl border border-sky-100 shadow-sm space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-slate-900">Your Current Active Plan</h3>
                <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-100">
                  Active
                </span>
              </div>

              {/* Banner image/design for active destination */}
              <div className="relative rounded-2xl overflow-hidden aspect-[21/9] bg-slate-900 text-white flex items-center justify-center">
                {/* Find image depending on preset or default */}
                <img 
                  src={
                    currentTrip.destination.includes('Tokyo') ? 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80' :
                    currentTrip.destination.includes('Santorini') ? 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80' :
                    currentTrip.destination.includes('Banff') ? 'https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=800&q=80' :
                    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={currentTrip.destination}
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                <div className="relative p-6 text-center">
                  <h4 className="text-2xl font-bold tracking-tight">{currentTrip.destination}</h4>
                  <p className="text-slate-200 text-xs mt-1 font-medium">
                    {currentTrip.days} Days • {currentTrip.travelers} Travelers
                  </p>
                </div>
              </div>

              {/* Trip stats info */}
              <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-100 text-center">
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Total Budget</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">${parseInt(currentTrip.budget).toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">Start Date</p>
                  <p className="text-sm font-bold text-slate-900 mt-1.5">{currentTrip.startDate || 'Jul 15, 2026'}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase">End Date</p>
                  <p className="text-sm font-bold text-slate-900 mt-1.5">{currentTrip.endDate || 'Jul 20, 2026'}</p>
                </div>
              </div>

              {/* Interests tag list */}
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Selected Interests</p>
                <div className="flex flex-wrap gap-2">
                  {currentTrip.interests?.map((interest, idx) => (
                    <span key={idx} className="bg-sky-50 text-sky-700 text-xs font-semibold px-3 py-1 rounded-full border border-sky-100">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex space-x-3 pt-2">
                <button
                  onClick={() => setActiveTab('itinerary')}
                  className="flex-1 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-md shadow-sky-600/10 hover:shadow-sky-600/25 text-center"
                >
                  View Full Itinerary & Map
                </button>
                <button
                  onClick={() => setActiveTab('budget')}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 rounded-xl text-sm transition-all text-center"
                >
                  Manage Budget
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-3xl border border-dashed border-slate-200 shadow-sm text-center py-16">
              <Compass className="h-12 w-12 text-slate-300 mx-auto mb-4 animate-pulse-slow" />
              <h3 className="text-lg font-bold text-slate-900">No Active Travel Plan Yet</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto mt-2 leading-relaxed">
                Unlock daily timetables, custom packing plans, optimized maps, and expense calculations by initializing a plan now.
              </p>
              <button
                onClick={() => setActiveTab('plan-trip')}
                className="mt-6 bg-sky-600 hover:bg-sky-700 text-white font-bold px-6 py-3 rounded-xl text-sm shadow-md transition-all inline-flex items-center space-x-2"
              >
                <span>Launch Planner Form</span>
                <Sparkles className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Popular Presets Quick Load Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Quick-Load Demo Itineraries</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {popularPresets.map((preset) => (
                <div 
                  key={preset.id}
                  onClick={() => onQuickLoadTrip(preset)}
                  className="group cursor-pointer bg-white rounded-2xl border border-slate-100 hover:border-sky-300 hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden relative">
                    <img 
                      src={preset.image} 
                      alt={preset.destination} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <p className="text-[10px] text-amber-300 font-bold uppercase tracking-wider">Demo</p>
                      <h4 className="text-sm font-bold truncate mt-0.5">{preset.destination}</h4>
                    </div>
                  </div>
                  <div className="p-4 flex-grow flex flex-col justify-between">
                    <p className="text-slate-500 text-[11px] leading-relaxed mb-3">{preset.tagline}</p>
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold border-t border-slate-50 pt-2.5">
                      <span>{preset.days} Days</span>
                      <span>Est: ${preset.budget}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Section: Weather Widget & Travel Tips */}
        <div className="space-y-6">
          
          {/* Weather Widget */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Destination Climate</h3>
              <CloudSun className="h-5 w-5 text-sky-500" />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xl font-bold text-slate-800 truncate max-w-[140px]">
                  {currentTrip ? currentTrip.destination.split(',')[0] : 'Tokyo'}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">Scattered Clouds</p>
              </div>
              <div className="text-right">
                <span className="text-3xl font-extrabold text-slate-900">
                  {currentTrip ? (currentTrip.destination.includes('Banff') ? '17°C' : '24°C') : '22°C'}
                </span>
                <p className="text-[10px] text-slate-400 mt-0.5">High: 26° | Low: 15°</p>
              </div>
            </div>

            {/* 3 Day Forecast */}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center text-xs">
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                <p className="text-slate-500">Wed</p>
                <p className="font-bold text-slate-900 mt-1">24°C</p>
                <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">Sunny</p>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                <p className="text-slate-500">Thu</p>
                <p className="font-bold text-slate-900 mt-1">22°C</p>
                <p className="text-[10px] text-sky-500 font-semibold mt-0.5">Cloudy</p>
              </div>
              <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                <p className="text-slate-500">Fri</p>
                <p className="font-bold text-slate-900 mt-1">19°C</p>
                <p className="text-[10px] text-indigo-500 font-semibold mt-0.5">Rain</p>
              </div>
            </div>
          </div>

          {/* Quick Tips Box */}
          <div className="bg-amber-50/50 p-6 rounded-3xl border border-amber-200/50 shadow-sm space-y-4">
            <div className="flex items-center space-x-2.5 pb-2 border-b border-amber-200/40">
              <Lightbulb className="h-5 w-5 text-amber-600" />
              <h3 className="text-sm font-bold text-amber-900 uppercase tracking-wider">AI Travel Insights</h3>
            </div>

            <ul className="space-y-3.5 text-xs text-amber-900/80 leading-relaxed font-medium">
              <li className="flex items-start space-x-2">
                <span className="text-amber-500 shrink-0">•</span>
                <span>
                  {currentTrip?.interests?.includes('Adventure') 
                    ? 'Pack waterproof clothing and high-traction footwear. Trail conditions can shift rapidly.'
                    : 'Check local museum schedules. Booking online often reveals 15% discounts.'}
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-amber-500 shrink-0">•</span>
                <span>
                  Keep digital copies of travel insurance and credentials stored offline on your mobile device.
                </span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-amber-500 shrink-0">•</span>
                <span>
                  Exchange currency at local banks rather than airport stands to avoid high fee markups.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
