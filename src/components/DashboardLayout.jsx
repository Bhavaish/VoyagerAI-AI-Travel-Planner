import React, { useState } from 'react';
import { 
  Compass, 
  LayoutDashboard, 
  Map, 
  Wallet, 
  BarChart3, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  ChevronDown,
  Sparkles,
  PlaneTakeoff
} from 'lucide-react';

export default function DashboardLayout({ 
  children, 
  activeTab, 
  setActiveTab, 
  user, 
  onLogout,
  currentTrip 
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const menuItems = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'plan-trip', name: 'Plan Trip', icon: PlaneTakeoff },
    { id: 'budget', name: 'Budget Planner', icon: Wallet },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
  ];

  // Include itinerary link in menu if a trip has been generated
  if (currentTrip) {
    menuItems.push({ id: 'itinerary', name: 'Generated Itinerary', icon: Map });
  }

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSidebarOpen(false);
  };

  const getPageTitle = () => {
    const activeItem = menuItems.find(item => item.id === activeTab);
    return activeItem ? activeItem.name : 'Dashboard';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 shrink-0">
        <div className="h-20 flex items-center px-6 border-b border-slate-800 space-x-3">
          <div className="bg-sky-500 text-white p-2 rounded-xl">
            <Compass className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Voyager<span className="text-sky-400">AI</span>
          </span>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-link-${item.id}`}
                onClick={() => handleTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/10' 
                    : 'hover:bg-slate-800 hover:text-white text-slate-400'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
                <span>{item.name}</span>
                {item.id === 'itinerary' && (
                  <span className="ml-auto bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/30">AI</span>
                )}
              </button>
            );
          })}
        </nav>

        {/* User Card */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center space-x-3 p-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-sky-500 to-sky-600 text-white flex items-center justify-center font-bold text-sm shadow-md">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name || 'Explorer'}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email || 'guest@voyager.ai'}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            id="sidebar-logout-btn"
            className="w-full mt-4 flex items-center justify-center space-x-2 py-2.5 rounded-xl border border-slate-800 hover:border-rose-900/30 hover:bg-rose-950/20 text-slate-400 hover:text-rose-400 text-xs font-bold transition-all"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden transition-all"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar for Mobile */}
      <aside className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 transform transition-transform duration-300 lg:hidden ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-20 flex items-center justify-between px-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="bg-sky-500 text-white p-2 rounded-xl">
              <Compass className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Voyager<span className="text-sky-400">AI</span>
            </span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex-grow px-4 py-6 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-sidebar-link-${item.id}`}
                onClick={() => handleTabChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/10' 
                    : 'hover:bg-slate-800 hover:text-white text-slate-400'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.name}</span>
                {item.id === 'itinerary' && (
                  <span className="ml-auto bg-amber-400/20 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-400/30">AI</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 bg-slate-950/40">
          <div className="flex items-center space-x-3 p-2">
            <div className="h-10 w-10 rounded-xl bg-sky-500 text-white flex items-center justify-center font-bold text-sm">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <div className="flex-grow min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name || 'Explorer'}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email || 'guest@voyager.ai'}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="w-full mt-4 flex items-center justify-center space-x-2 py-2.5 rounded-xl border border-slate-800 hover:border-rose-900/30 hover:bg-rose-950/20 text-slate-400 hover:text-rose-400 text-xs font-bold transition-all"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-35">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              id="hamburger-menu-btn"
              className="lg:hidden text-slate-600 p-2 hover:text-sky-600 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight flex items-center space-x-2">
              <span>{getPageTitle()}</span>
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            {/* Quick Trip status */}
            {currentTrip && activeTab !== 'itinerary' && (
              <button 
                onClick={() => setActiveTab('itinerary')}
                className="hidden md:flex items-center space-x-2 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold px-3 py-2 rounded-xl border border-amber-200 transition-all"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>Active Plan: {currentTrip.destination}</span>
              </button>
            )}

            {/* Notifications Trigger */}
            <div className="relative">
              <button 
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                id="notification-bell-btn"
                className="p-2.5 rounded-xl border border-slate-100 hover:bg-slate-50 text-slate-600 transition-all relative"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-sky-500 animate-ping" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-sky-500" />
              </button>

              {notificationsOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setNotificationsOpen(false)} />
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 animate-fade-in-up">
                    <h4 className="text-sm font-bold text-slate-900 mb-3 pb-2 border-b border-slate-100">Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex space-x-3 text-xs">
                        <div className="bg-sky-50 text-sky-600 p-1.5 rounded-lg h-7 w-7 flex items-center justify-center shrink-0">
                          <Compass className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">Welcome to VoyagerAI!</p>
                          <p className="text-slate-500 mt-0.5">Explore features or click "Plan Trip" to construct a new custom itinerary.</p>
                        </div>
                      </div>
                      {currentTrip && (
                        <div className="flex space-x-3 text-xs border-t border-slate-50 pt-3">
                          <div className="bg-amber-50 text-amber-600 p-1.5 rounded-lg h-7 w-7 flex items-center justify-center shrink-0">
                            <Sparkles className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">Itinerary Generated Successfully</p>
                            <p className="text-slate-500 mt-0.5">Your journey to {currentTrip.destination} is active. View details on the Map or adjust the budget items.</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                id="profile-dropdown-btn"
                className="flex items-center space-x-2 p-1.5 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all"
              >
                <div className="h-8 w-8 rounded-lg bg-sky-500 text-white flex items-center justify-center font-bold text-sm">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <span className="hidden sm:inline text-sm font-bold text-slate-700">{user?.name?.split(' ')[0]}</span>
                <ChevronDown className="h-4 w-4 text-slate-500" />
              </button>

              {profileDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50 animate-fade-in-up">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs text-slate-500">Signed in as</p>
                      <p className="text-sm font-bold text-slate-900 truncate">{user?.email}</p>
                    </div>
                    <button 
                      onClick={() => { setProfileDropdownOpen(false); setActiveTab('overview'); }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                    >
                      Dashboard Overview
                    </button>
                    <button 
                      onClick={() => { setProfileDropdownOpen(false); setActiveTab('plan-trip'); }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 font-medium"
                    >
                      Plan New Trip
                    </button>
                    <div className="border-t border-slate-100 my-1" />
                    <button 
                      onClick={() => { setProfileDropdownOpen(false); onLogout(); }}
                      id="profile-logout-btn"
                      className="w-full text-left px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50 font-bold flex items-center space-x-2"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Content body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
