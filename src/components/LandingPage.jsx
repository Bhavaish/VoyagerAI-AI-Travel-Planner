import React from 'react';
import { Sparkles, MapPin, Calendar, Compass, TrendingUp, Shield, Star, Menu, X } from 'lucide-react';

export default function LandingPage({ onNavigate, onStartPlanning }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-sky-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="bg-sky-500 text-white p-2 rounded-xl shadow-md shadow-sky-500/20">
              <Compass className="h-6 w-6 animate-spin-slow" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              Voyager<span className="text-sky-500">AI</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-sky-600 transition-colors">Features</a>
            <a href="#destinations" className="hover:text-sky-600 transition-colors">Popular Destinations</a>
            <a href="#testimonials" className="hover:text-sky-600 transition-colors">Reviews</a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('auth')} 
              className="text-sm font-semibold text-slate-700 hover:text-sky-600 transition-colors px-4 py-2"
            >
              Sign In
            </button>
            <button 
              onClick={onStartPlanning} 
              className="bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-sky-600/10 hover:shadow-sky-600/20 hover:scale-[1.02] transition-all"
            >
              Start Planning
            </button>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-700 p-2 hover:text-sky-600 transition-colors"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden glass border-b border-sky-100 px-4 pt-2 pb-6 space-y-3">
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-sky-50 font-medium"
            >
              Features
            </a>
            <a 
              href="#destinations" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-sky-50 font-medium"
            >
              Popular Destinations
            </a>
            <a 
              href="#testimonials" 
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-slate-700 hover:bg-sky-50 font-medium"
            >
              Reviews
            </a>
            <div className="pt-4 border-t border-sky-100 flex flex-col space-y-2">
              <button 
                onClick={() => { setMobileMenuOpen(false); onNavigate('auth'); }}
                className="w-full text-center py-2.5 rounded-xl text-slate-700 font-semibold border border-slate-200 hover:bg-slate-100"
              >
                Sign In
              </button>
              <button 
                onClick={() => { setMobileMenuOpen(false); onStartPlanning(); }}
                className="w-full text-center py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold shadow-md"
              >
                Start Planning
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:py-32 flex-grow">
        {/* Ocean gradients & design details */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.sky.100),theme(colors.slate.50))] opacity-60" />
        <div className="absolute top-20 right-0 -z-10 w-96 h-96 bg-amber-100 rounded-full filter blur-3xl opacity-40 animate-pulse-slow" />
        <div className="absolute bottom-10 left-10 -z-10 w-80 h-80 bg-sky-200 rounded-full filter blur-3xl opacity-30 animate-pulse-slow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-sky-50 border border-sky-200 text-sky-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 animate-fade-in-up">
            <Sparkles className="h-4 w-4 text-sky-500 animate-pulse" />
            <span>Next-Gen Travel Planning is Here</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-tight animate-fade-in-up">
            Your Next Adventure,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-sky-500 to-amber-600">
              Intelligently Structured by AI
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed animate-fade-in-up">
            Skip the endless browser tabs. VoyagerAI tailors daily itineraries, estimates optimized budgets, and maps travel details in seconds.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
            <button 
              onClick={onStartPlanning} 
              id="hero-cta-btn"
              className="w-full sm:w-auto bg-sky-600 hover:bg-sky-700 text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-sky-600/20 hover:shadow-sky-600/35 hover:scale-[1.03] transition-all flex items-center justify-center space-x-3 text-lg"
            >
              <span>Plan a Trip Free</span>
              <Sparkles className="h-5 w-5" />
            </button>
            <a 
              href="#features" 
              className="w-full sm:w-auto text-slate-700 hover:text-sky-600 font-semibold px-6 py-4 rounded-2xl hover:bg-white/80 border border-transparent hover:border-sky-100 transition-all flex items-center justify-center space-x-2"
            >
              <span>See How it Works</span>
            </a>
          </div>

          {/* Premium Mock Preview Card */}
          <div className="mt-16 relative mx-auto max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-sky-100/50 bg-white/70 backdrop-blur-md p-2 sm:p-4 animate-float">
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 via-transparent to-amber-500/5 pointer-events-none rounded-3xl" />
            <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-gradient-to-br from-slate-900 via-slate-800 to-sky-950 relative flex items-center justify-center text-white">
              {/* Decorative map elements */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
              <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full border border-sky-500/20 animate-ping" />
              <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full border border-amber-500/10 animate-pulse-slow" />
              
              <div className="relative text-center p-6 max-w-md">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl mb-4 inline-block">
                  <MapPin className="h-10 w-10 text-amber-400 mx-auto animate-bounce" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold">Intelligent Route Generation</h3>
                <p className="text-slate-300 text-sm mt-2">
                  AI optimizes your routes to minimize travel time and maximize local discovery.
                </p>
                <div className="mt-4 flex justify-center space-x-2">
                  <span className="bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full text-xs font-semibold border border-sky-500/30">Day 1: Sightseeing</span>
                  <span className="bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-semibold border border-amber-500/30">Day 2: Gastronomy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white border-t border-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Designed to Take the Stress Out of Planning
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We coordinate the details so you can focus on the journey. Here's how VoyagerAI builds your dream vacation.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-sky-200 hover:bg-sky-50/20 hover:scale-[1.02] transition-all group">
              <div className="bg-sky-500/10 text-sky-600 p-4 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-all">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Custom Day-by-Day Planning</h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Get hour-by-hour itineraries built around your interests—from extreme adventures to quiet museum strolls.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-sky-200 hover:bg-sky-50/20 hover:scale-[1.02] transition-all group">
              <div className="bg-sky-500/10 text-sky-600 p-4 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-all">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Dynamic Budget Guardrails</h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                Estimate costs for flights, hotels, food, and activities. Track expenses with automatic alerts as you modify items.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-sky-200 hover:bg-sky-50/20 hover:scale-[1.02] transition-all group">
              <div className="bg-sky-500/10 text-sky-600 p-4 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-all">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Curated Accommodations</h3>
              <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                AI recommends highly rated hotels aligned with your budget, complete with mock images and real-time review summaries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Showcase */}
      <section id="destinations" className="py-24 bg-slate-50 border-t border-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Popular Journeys Planned This Week</h2>
              <p className="mt-2 text-slate-600">See what other globetrotters are designing using our planner.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                city: 'Tokyo, Japan',
                tags: ['Culture', 'Adventure', 'Foodie'],
                image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=600&q=80',
                cost: '$1,850'
              },
              {
                city: 'Santorini, Greece',
                tags: ['Relaxation', 'Romance', 'Nature'],
                image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=600&q=80',
                cost: '$2,400'
              },
              {
                city: 'Banff, Canada',
                tags: ['Hiking', 'Mountains', 'Adventure'],
                image: 'https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=600&q=80',
                cost: '$1,200'
              }
            ].map((dest, i) => (
              <div key={i} className="group relative rounded-3xl overflow-hidden shadow-lg bg-white hover:scale-[1.01] transition-all duration-300">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img 
                    src={dest.image} 
                    alt={dest.city} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end text-white">
                    <div>
                      <p className="text-xs text-amber-300 font-semibold tracking-wider uppercase">Trending</p>
                      <h4 className="text-xl font-bold mt-0.5">{dest.city}</h4>
                    </div>
                    <span className="bg-sky-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg">Est: {dest.cost}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap gap-2">
                    {dest.tags.map((t, idx) => (
                      <span key={idx} className="bg-sky-50 text-sky-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-sky-100">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button 
                    onClick={onStartPlanning} 
                    className="mt-6 w-full py-2.5 rounded-xl border border-sky-200 text-sky-600 font-bold hover:bg-sky-50 hover:border-sky-300 transition-all text-sm"
                  >
                    Use Template
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-white border-t border-sky-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Approved by Modern Travelers</h2>
            <p className="mt-4 text-slate-600">Discover how VoyagerAI helps travelers build perfect getaways.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Jenkins',
                role: 'Solo Backpacker',
                comment: 'The timeline generator is incredible. It scheduled my days in Kyoto perfectly, combining shrines and local ramen spots without exhausting me.',
                rating: 5,
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
              },
              {
                name: 'Mark & Elena',
                role: 'Honeymooners',
                comment: 'We used the budget planner to split expenses for Greece. The warning alerts kept us in check when picking hotels. Highly recommended!',
                rating: 5,
                avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
              },
              {
                name: 'David Chen',
                role: 'Family Planner',
                comment: 'With 3 kids, schedule conflicts are bound to happen. VoyagerAI suggestions let us filter for family-friendly activities and budget accommodation in Banff.',
                rating: 5,
                avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
              }
            ].map((t, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                <div>
                  <div className="flex space-x-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm italic leading-relaxed">
                    "{t.comment}"
                  </p>
                </div>
                <div className="mt-8 flex items-center space-x-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-sky-100" />
                  <div>
                    <h5 className="text-sm font-bold text-slate-900">{t.name}</h5>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="flex items-center space-x-3">
            <div className="bg-sky-500 text-white p-2 rounded-xl">
              <Compass className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Voyager<span className="text-sky-400">AI</span>
            </span>
          </div>

          <p className="text-sm">
            © {new Date().getFullYear()} VoyagerAI. Built with premium design standards.
          </p>
        </div>
      </footer>
    </div>
  );
}
