import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Sparkles, Compass } from 'lucide-react';

export default function AuthInterface({ onLoginSuccess, onNavigate }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('traveler@voyager.ai');
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('Alex Johnson');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password || (!isLogin && !name)) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);

    // Mock network request
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess({
        email: email,
        name: isLogin ? 'Alex Johnson' : name,
      });
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-50 relative flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans overflow-hidden">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_50rem_at_center,theme(colors.sky.100),theme(colors.slate.50))] opacity-80" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-sky-200 rounded-full filter blur-3xl opacity-40 animate-pulse-slow" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-100 rounded-full filter blur-3xl opacity-40 animate-pulse-slow" />

      <div className="max-w-md w-full space-y-8 animate-fade-in-up">
        {/* Logo and title */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 cursor-pointer mb-6" onClick={() => onNavigate('landing')}>
            <div className="bg-sky-500 text-white p-2.5 rounded-2xl shadow-lg shadow-sky-500/20">
              <Compass className="h-7 w-7" />
            </div>
            <span className="text-3xl font-extrabold tracking-tight text-slate-900">
              Voyager<span className="text-sky-500">AI</span>
            </span>
          </div>
          <h2 className="text-2xl font-bold text-slate-950">
            {isLogin ? 'Welcome back, explorer' : 'Create your planner account'}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {isLogin ? 'Access your customized itineraries & budgets' : 'Start detailing your AI travel options'}
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white/80 backdrop-blur-xl border border-sky-100/80 p-8 rounded-3xl shadow-xl shadow-slate-100/50">
          <form className="space-y-5" onSubmit={handleSubmit} id="auth-form">
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2.5 rounded-xl text-sm font-semibold">
                {error}
              </div>
            )}

            {!isLogin && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    id="auth-name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none text-sm transition-all text-slate-900"
                    placeholder="Alex Johnson"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none text-sm transition-all text-slate-900"
                  placeholder="traveler@voyager.ai"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                {isLogin && (
                  <a href="#" className="text-xs font-semibold text-sky-600 hover:underline">Forgot password?</a>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  id="auth-password-input"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3 border border-slate-200 rounded-xl bg-white/50 focus:bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none text-sm transition-all text-slate-900"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              id="auth-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center space-x-2 py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-sky-500/10 text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Social Sign In Divider */}
          <div className="mt-6 flex items-center justify-between">
            <span className="border-b border-slate-200 w-full" />
            <span className="text-xs text-slate-500 px-3 uppercase tracking-wider font-semibold whitespace-nowrap">Or sign in with</span>
            <span className="border-b border-slate-200 w-full" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onLoginSuccess({ email: 'google@voyager.ai', name: 'Google Explorer' })}
              className="flex items-center justify-center space-x-2 py-2.5 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.113-5.136 4.113-3.328 0-6.035-2.69-6.035-6.009s2.707-6.01 6.035-6.01c1.5 0 2.87.55 3.93 1.458l3.01-3.001C18.9 3.012 15.82 2 12.24 2 6.58 2 2 6.568 2 12.204c0 5.637 4.58 10.203 10.24 10.203 5.9 0 10.43-4.115 10.43-10.222 0-.693-.06-1.353-.18-1.9H12.24z" />
              </svg>
              <span>Google</span>
            </button>
            <button
              type="button"
              onClick={() => onLoginSuccess({ email: 'github@voyager.ai', name: 'GitHub Voyager' })}
              className="flex items-center justify-center space-x-2 py-2.5 px-4 border border-slate-200 rounded-xl hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
              <span>GitHub</span>
            </button>
          </div>

          {/* Toggle */}
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-semibold text-sky-600 hover:text-sky-700"
            >
              {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
            </button>
          </div>
        </div>

        {/* Back to landing */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('landing')}
            className="text-xs text-slate-500 hover:text-sky-600 font-semibold"
          >
            ← Back to Homepage
          </button>
        </div>
      </div>
    </div>
  );
}
