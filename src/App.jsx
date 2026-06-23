import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthInterface from './components/AuthInterface';
import DashboardLayout from './components/DashboardLayout';
import Overview from './components/Overview';
import PlanTripForm from './components/PlanTripForm';
import GeneratedItinerary from './components/GeneratedItinerary';
import BudgetPlanner from './components/BudgetPlanner';
import Analytics from './components/Analytics';

export default function App() {
  const [page, setPage] = useState('landing'); // 'landing' | 'auth' | 'dashboard'
  const [dashboardTab, setDashboardTab] = useState('overview'); // 'overview' | 'plan-trip' | 'budget' | 'analytics' | 'itinerary'
  const [user, setUser] = useState(null); // { email, name }
  const [currentTrip, setCurrentTrip] = useState(null); // { destination, startDate, endDate, days, travelers, budget, interests }
  const [expenses, setExpenses] = useState([]); // list of itemized budget costs

  // Login handler
  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setPage('dashboard');
    setDashboardTab('overview');
  };

  // Logout handler
  const handleLogout = () => {
    setUser(null);
    setCurrentTrip(null);
    setExpenses([]);
    setPage('landing');
    setDashboardTab('overview');
  };

  // Start planning from landing page CTA
  const handleStartPlanning = () => {
    if (user) {
      setPage('dashboard');
      setDashboardTab('plan-trip');
    } else {
      setPage('auth');
    }
  };

  // Form submission / AI generation callback
  const handleTripGenerated = (tripData) => {
    setCurrentTrip(tripData);
    setDashboardTab('itinerary');
  };

  // Instantly load preset templates (for rapid testing/inspection)
  const handleQuickLoadTrip = (preset) => {
    // Generate dates starting today
    const today = new Date();
    const startDate = today.toISOString().split('T')[0];
    const end = new Date(today);
    end.setDate(today.getDate() + preset.days);
    const endDate = end.toISOString().split('T')[0];

    const tripData = {
      destination: preset.destination,
      startDate,
      endDate,
      days: preset.days,
      travelers: 2,
      budget: preset.budget,
      interests: preset.interests
    };

    // If user is guest, sign them in with a test account so they can play right away
    if (!user) {
      setUser({
        email: 'tester@voyager.ai',
        name: 'Guest Traveler'
      });
    }

    setCurrentTrip(tripData);
    setPage('dashboard');
    setDashboardTab('itinerary');
  };

  // Navigation router switch
  const renderView = () => {
    if (page === 'landing') {
      return (
        <LandingPage 
          onNavigate={setPage} 
          onStartPlanning={handleStartPlanning} 
        />
      );
    }

    if (page === 'auth') {
      return (
        <AuthInterface 
          onLoginSuccess={handleLoginSuccess} 
          onNavigate={setPage} 
        />
      );
    }

    if (page === 'dashboard') {
      return (
        <DashboardLayout
          activeTab={dashboardTab}
          setActiveTab={setDashboardTab}
          user={user}
          onLogout={handleLogout}
          currentTrip={currentTrip}
        >
          {dashboardTab === 'overview' && (
            <Overview 
              user={user} 
              currentTrip={currentTrip} 
              onQuickLoadTrip={handleQuickLoadTrip} 
              setActiveTab={setDashboardTab} 
            />
          )}
          {dashboardTab === 'plan-trip' && (
            <PlanTripForm 
              onTripGenerated={handleTripGenerated} 
            />
          )}
          {dashboardTab === 'itinerary' && (
            <GeneratedItinerary 
              currentTrip={currentTrip} 
            />
          )}
          {dashboardTab === 'budget' && (
            <BudgetPlanner 
              currentTrip={currentTrip} 
              expenses={expenses} 
              setExpenses={setExpenses} 
            />
          )}
          {dashboardTab === 'analytics' && (
            <Analytics 
              currentTrip={currentTrip} 
              expenses={expenses} 
            />
          )}
        </DashboardLayout>
      );
    }

    return null;
  };

  return <React.Fragment>{renderView()}</React.Fragment>;
}
