import React from 'react';
import { 
  BarChart3, 
  Leaf, 
  Percent, 
  TrendingUp, 
  DollarSign,
  Compass,
  ArrowUpRight
} from 'lucide-react';

export default function Analytics({ currentTrip, expenses }) {
  const totalBudget = currentTrip ? parseInt(currentTrip.budget) : 3000;
  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const days = currentTrip ? parseInt(currentTrip.days) : 5;
  const avgDailySpend = days > 0 ? Math.round(totalSpent / days) : 0;

  // Group categories
  const categories = ['Flights', 'Hotel', 'Dining', 'Activities', 'Transport', 'Other'];
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const maxCategoryCost = Math.max(...categories.map(c => categoryTotals[c] || 0), 100);

  // Carbon footprint calculator (simple mock model: flights + hotels + transport)
  const calculateCarbon = () => {
    let flightCo2 = (categoryTotals['Flights'] || 0) * 0.12; // kg CO2
    let hotelCo2 = (categoryTotals['Hotel'] || 0) * 0.08;
    let transportCo2 = (categoryTotals['Transport'] || 0) * 0.05;
    return Math.round(flightCo2 + hotelCo2 + transportCo2) || 450;
  };

  const co2Footprint = calculateCarbon();
  const ecoSaving = Math.round(co2Footprint * 0.25); // simulated eco savings

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Daily Average Spend</p>
            <h3 className="text-2xl font-extrabold text-slate-900">${avgDailySpend} / day</h3>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">Calculated over {days} days</p>
          </div>
          <div className="bg-sky-50 text-sky-600 p-3.5 rounded-xl border border-sky-100 shrink-0">
            <DollarSign className="h-6 w-6" />
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Estimated Carbon Impact</p>
            <h3 className="text-2xl font-extrabold text-slate-900">{co2Footprint} kg CO₂</h3>
            <p className="text-[10px] text-emerald-600 font-bold mt-0.5 flex items-center">
              <Leaf className="h-3 w-3 mr-1" />
              <span>Saved {ecoSaving}kg via train routes</span>
            </p>
          </div>
          <div className="bg-emerald-50 text-emerald-600 p-3.5 rounded-xl border border-emerald-100 shrink-0">
            <Leaf className="h-6 w-6" />
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Interest Alignment</p>
            <h3 className="text-2xl font-extrabold text-slate-900">96% Index Match</h3>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">Highly optimized schedule</p>
          </div>
          <div className="bg-indigo-50 text-indigo-600 p-3.5 rounded-xl border border-indigo-100 shrink-0">
            <Percent className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Horizontal Bar Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Cost Breakdown by Category</h3>
            <p className="text-xs text-slate-500 mt-1">Comparison of absolute allocations</p>
          </div>

          <div className="space-y-4 pt-2">
            {categories.map((cat) => {
              const amount = categoryTotals[cat] || 0;
              const ratio = Math.max(8, Math.round((amount / maxCategoryCost) * 100));
              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-700">{cat}</span>
                    <span className="font-extrabold text-slate-900">${amount.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-sky-500 rounded-full transition-all duration-1000"
                      style={{ width: `${amount > 0 ? ratio : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 2: SVG Line/Area Trend Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Daily Travel Expense Trend</h3>
            <p className="text-xs text-slate-500 mt-1">Daily spent simulation curve</p>
          </div>

          {/* Custom SVG Area curve */}
          <div className="relative pt-2">
            <svg viewBox="0 0 400 200" className="w-full h-auto">
              {/* Grid Lines */}
              <line x1="30" y1="20" x2="380" y2="20" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="30" y1="70" x2="380" y2="70" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="30" y1="120" x2="380" y2="120" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="30" y1="170" x2="380" y2="170" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* Y Axis Labels */}
              <text x="20" y="25" fill="#94a3b8" fontSize="8" textAnchor="end">$600</text>
              <text x="20" y="75" fill="#94a3b8" fontSize="8" textAnchor="end">$300</text>
              <text x="20" y="125" fill="#94a3b8" fontSize="8" textAnchor="end">$150</text>
              <text x="20" y="175" fill="#94a3b8" fontSize="8" textAnchor="end">$0</text>

              {/* Area Shading under curve */}
              <path 
                d="M 30,170 Q 100,50 170,120 T 310,40 L 380,80 L 380,170 Z" 
                fill="url(#areaGradient)" 
              />

              {/* Curve Line */}
              <path 
                d="M 30,170 Q 100,50 170,120 T 310,40 L 380,80" 
                fill="none" 
                stroke="#0284c7" 
                strokeWidth="3.5" 
                strokeLinecap="round"
              />

              {/* Chart Node Dots */}
              <circle cx="100" cy="80" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
              <circle cx="170" cy="120" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
              <circle cx="240" cy="70" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
              <circle cx="310" cy="40" r="5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />

              {/* X Axis Labels */}
              <text x="30" y="190" fill="#94a3b8" fontSize="8" textAnchor="middle">Day 1</text>
              <text x="110" y="190" fill="#94a3b8" fontSize="8" textAnchor="middle">Day 2</text>
              <text x="200" y="190" fill="#94a3b8" fontSize="8" textAnchor="middle">Day 3</text>
              <text x="290" y="190" fill="#94a3b8" fontSize="8" textAnchor="middle">Day 4</text>
              <text x="370" y="190" fill="#94a3b8" fontSize="8" textAnchor="middle">Day 5</text>

              {/* Gradients */}
              <defs>
                <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

      </div>

      {/* Suggestions block */}
      <div className="bg-sky-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-sky-500/20 to-transparent pointer-events-none" />
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="text-lg font-bold flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-amber-400" />
              <span>Optimizing Your Travel Expenses</span>
            </h4>
            <p className="text-xs text-sky-200 leading-relaxed max-w-xl">
              By adjusting your Day 3 activities to public transit and shifting hotel stays to our recommended boutique option, you could shave $350 off the final bill with 100% of your interest goals intact.
            </p>
          </div>
          <button className="bg-white text-sky-900 hover:bg-sky-50 font-bold px-5 py-3 rounded-xl text-xs flex items-center space-x-2 shrink-0 shadow-md transition-all">
            <span>Apply Optimization</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
