import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Wallet, 
  AlertTriangle,
  Plane,
  Building,
  Utensils,
  Compass,
  Train,
  DollarSign
} from 'lucide-react';

const categoryIcons = {
  Flights: Plane,
  Hotel: Building,
  Dining: Utensils,
  Activities: Compass,
  Transport: Train,
  Other: DollarSign
};

export default function BudgetPlanner({ currentTrip, expenses, setExpenses }) {
  const [totalBudget, setTotalBudget] = useState(3000);
  const [newItemName, setNewItemName] = useState('');
  const [newItemAmount, setNewItemAmount] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Activities');
  const [filterCategory, setFilterCategory] = useState('All');

  // Load budget from current trip if active
  useEffect(() => {
    if (currentTrip) {
      setTotalBudget(parseInt(currentTrip.budget) || 3000);
      
      const travelers = parseInt(currentTrip.travelers) || 2;
      const days = parseInt(currentTrip.days) || 5;

      // Seed mock expenses based on destination and inputs
      const seedExpenses = [
        { id: '1', name: 'Round-trip Flights', amount: 350 * travelers, category: 'Flights' },
        { id: '2', name: 'Hotel Booking Reservation', amount: 150 * days * Math.ceil(travelers/2), category: 'Hotel' },
        { id: '3', name: 'Dining & Street Eats', amount: 40 * days * travelers, category: 'Dining' },
        { id: '4', name: 'Local Rail & Subway Pass', amount: 30 * travelers, category: 'Transport' },
        { id: '5', name: 'Guided City Tour Passes', amount: 80 * travelers, category: 'Activities' },
      ];
      setExpenses(seedExpenses);
    } else if (expenses.length === 0) {
      // Default placeholder expenses if guest just clicks budget
      setTotalBudget(3000);
      setExpenses([
        { id: '1', name: 'Flights to Santorini', amount: 1200, category: 'Flights' },
        { id: '2', name: 'Caldera View Suite (3 nights)', amount: 900, category: 'Hotel' },
        { id: '3', name: 'Greek Tavern Dinners', amount: 350, category: 'Dining' },
        { id: '4', name: 'Car Rental', amount: 150, category: 'Transport' },
      ]);
    }
  }, [currentTrip]);

  const totalSpent = expenses.reduce((sum, item) => sum + item.amount, 0);
  const remainingBudget = totalBudget - totalSpent;
  const spentPercentage = Math.min(100, Math.round((totalSpent / totalBudget) * 100));

  // Determine indicator color
  let progressColor = 'bg-sky-500';
  let progressBg = 'bg-sky-100';
  let badgeColor = 'bg-sky-50 text-sky-700 border-sky-100';
  
  if (spentPercentage >= 90) {
    progressColor = 'bg-rose-500';
    progressBg = 'bg-rose-100';
    badgeColor = 'bg-rose-50 text-rose-700 border-rose-100';
  } else if (spentPercentage >= 75) {
    progressColor = 'bg-amber-500';
    progressBg = 'bg-amber-100';
    badgeColor = 'bg-amber-50 text-amber-700 border-amber-100';
  }

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!newItemName.trim() || !newItemAmount) return;

    const newItem = {
      id: Date.now().toString(),
      name: newItemName,
      amount: parseFloat(newItemAmount),
      category: newItemCategory
    };

    setExpenses([...expenses, newItem]);
    setNewItemName('');
    setNewItemAmount('');
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const filteredExpenses = filterCategory === 'All' 
    ? expenses 
    : expenses.filter(item => item.category === filterCategory);

  // Category totals
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Top Banner & Progress Bar */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center space-x-2">
              <Wallet className="h-5 w-5 text-sky-500" />
              <span>Budget Overview</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Current trip destination: <span className="font-bold text-slate-800">{currentTrip?.destination || 'Demo Mode'}</span>
            </p>
          </div>
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${badgeColor}`}>
            {spentPercentage}% Spent
          </span>
        </div>

        {/* Big numbers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 text-center sm:text-left">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Allocated</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">${totalBudget.toLocaleString()}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Spent</p>
            <p className="text-2xl font-extrabold text-slate-900 mt-1">${totalSpent.toLocaleString()}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Remaining Balance</p>
            <p className={`text-2xl font-extrabold mt-1 ${remainingBudget < 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
              ${remainingBudget.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Progress bar visual */}
        <div className="space-y-2 pt-2">
          <div className={`w-full h-3.5 rounded-full overflow-hidden ${progressBg}`}>
            <div className={`h-full rounded-full transition-all duration-500 ${progressColor}`} style={{ width: `${spentPercentage}%` }} />
          </div>
          
          <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold">
            <span>Spent: ${totalSpent.toLocaleString()}</span>
            <span>Limit: ${totalBudget.toLocaleString()}</span>
          </div>

          {/* Alert Message */}
          {spentPercentage >= 90 && (
            <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center space-x-3 text-xs text-rose-700 font-semibold animate-pulse-slow">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Warning: You have allocated over 90% of your travel budget. Consider modifying hotel or activity tiers.</span>
            </div>
          )}
        </div>
      </div>

      {/* Main split layout: Form & category lists vs Items table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Form & category badges */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-50">Add Custom Expense</h3>
            
            <form onSubmit={handleAddExpense} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Item Name</label>
                <input
                  id="budget-item-name"
                  type="text"
                  required
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="e.g. Scuba diving ticket"
                  className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white text-sm outline-none focus:ring-2 focus:ring-sky-500 transition-all text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Amount ($)</label>
                  <input
                    id="budget-item-amount"
                    type="number"
                    required
                    min="1"
                    value={newItemAmount}
                    onChange={(e) => setNewItemAmount(e.target.value)}
                    placeholder="120"
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white text-sm outline-none focus:ring-2 focus:ring-sky-500 transition-all text-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Category</label>
                  <select
                    id="budget-item-category"
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white text-sm outline-none focus:ring-2 focus:ring-sky-500 transition-all text-slate-900"
                  >
                    <option value="Flights">Flights</option>
                    <option value="Hotel">Hotel</option>
                    <option value="Dining">Dining</option>
                    <option value="Activities">Activities</option>
                    <option value="Transport">Transport</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <button
                id="budget-add-btn"
                type="submit"
                className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl text-sm transition-all shadow-md shadow-sky-600/10 hover:shadow-sky-600/25 flex items-center justify-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Item</span>
              </button>
            </form>
          </div>

          {/* Category distribution */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-slate-50">Category Distribution</h3>
            <div className="space-y-3">
              {Object.keys(categoryIcons).map((cat) => {
                const CatIcon = categoryIcons[cat];
                const amount = categoryTotals[cat] || 0;
                const percent = totalSpent > 0 ? Math.round((amount / totalSpent) * 100) : 0;
                return (
                  <div key={cat} className="flex items-center justify-between text-xs font-semibold">
                    <div className="flex items-center space-x-2.5 text-slate-600">
                      <div className="bg-slate-50 p-1.5 rounded-lg border border-slate-100 text-slate-500">
                        <CatIcon className="h-3.5 w-3.5" />
                      </div>
                      <span>{cat}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-900">${amount.toLocaleString()}</span>
                      <span className="text-[10px] text-slate-400 ml-1.5 font-bold">{percent}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Items list */}
        <div className="lg:col-span-2 space-y-4">
          {/* Header & filters */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900">Itemized Travel Costs</h3>
            
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold outline-none focus:ring-1 focus:ring-sky-500 bg-white"
            >
              <option value="All">All Categories</option>
              <option value="Flights">Flights</option>
              <option value="Hotel">Hotel</option>
              <option value="Dining">Dining</option>
              <option value="Activities">Activities</option>
              <option value="Transport">Transport</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Expense card list */}
          <div className="space-y-3">
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((item) => {
                const CatIcon = categoryIcons[item.category] || DollarSign;
                return (
                  <div 
                    key={item.id} 
                    className="group bg-white p-4 rounded-2xl border border-slate-100 hover:border-sky-100 hover:shadow-sm transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="bg-sky-50 text-sky-600 p-2.5 rounded-xl border border-sky-100 shrink-0">
                        <CatIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{item.category}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <span className="text-sm font-extrabold text-slate-900">${item.amount.toLocaleString()}</span>
                      <button
                        onClick={() => handleDeleteExpense(item.id)}
                        className="text-slate-400 hover:text-rose-600 p-2 rounded-lg hover:bg-slate-50 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Delete expense"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-200 text-center text-slate-400 py-16">
                <Wallet className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold">No expenses found for filter: {filterCategory}</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
