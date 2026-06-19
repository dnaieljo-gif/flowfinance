import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Cpu, TrendingUp, Sparkles, Database, BarChart3, ArrowRight, Zap, Target, Sliders, X, User, DollarSign, Lock } from 'lucide-react';
import { UserProfile } from '../types';

interface LandingPageProps {
  onEnterApp: (mode: 'demo' | 'fresh', customProfile?: Partial<UserProfile>) => void;
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');

  // Input states
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Step-by-step onboarding states
  const [onboardingPage, setOnboardingPage] = useState<number>(0); // 0 = login stage, 1-4 = instruction slides

  // Switch auth tab and optionally auto-fill demo details for convenience
  const handleAuthTabChange = (tab: 'login' | 'signup') => {
    setAuthTab(tab);
    if (tab === 'login') {
      setDisplayName('');
      setEmail('daniel@flow.com');
      setPassword('danielSecure44');
    } else {
      setDisplayName('');
      setEmail('');
      setPassword('');
    }
  };

  const handleLaunch = () => {
    const customProfile: Partial<UserProfile> = {
      displayName: displayName.trim() || (authTab === 'login' ? 'Daniel Jordan' : 'New Analyst'),
      email: email.trim() || (authTab === 'login' ? 'daniel@flow.com' : 'newuser@flowfinance.org'),
      photoURL: authTab === 'login' ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop' : '',
      baselineLiquidity: authTab === 'login' ? 24500 : 5000,
      baselineInvestments: authTab === 'login' ? 82500 : 15000,
      monthlySavingsGoal: authTab === 'login' ? 1500 : 1200
    };

    onEnterApp(authTab === 'login' ? 'demo' : 'fresh', customProfile);
    setIsModalOpen(false);
    setOnboardingPage(0);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Go to first instruction slide
    setOnboardingPage(1);
  };
  return (
    <div id="landing-page" className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans selection:bg-blue-500 selection:text-white overflow-hidden relative">
      {/* Absolute Ambient Background Lights */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-900/[0.04] blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-900/[0.04] blur-[180px] rounded-full pointer-events-none"></div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 px-6 max-w-7xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full backdrop-blur-md shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            <span className="text-[10px] font-sans font-bold text-blue-300 uppercase tracking-widest">Built-in AI Budget Management Activates</span>
          </div>
 
          <h1 className="text-4xl sm:text-6xl font-sans font-bold tracking-tight text-white leading-tight">
            A Clean approach to <br />
            <span className="text-blue-400">
              Personal Asset Intelligence
            </span>
          </h1>
 
          <p className="max-w-2xl mx-auto text-slate-400 text-sm sm:text-base leading-relaxed">
            FlowFinance orchestrates your ledger logs and goals with <strong className="text-blue-300">intelligent, proactive AI budget management</strong>. Our companion assistant continuously scans categories, flags overspending risk, and designs strategies to prevent any budget overflow.
          </p>
 
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-xs text-white font-bold tracking-wider uppercase rounded-lg transition-all shadow-md hover:shadow-blue-500/20 cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </motion.div>

        {/* Floating Holographic Dashboard Mockup Frame */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-16 relative mx-auto max-w-5xl rounded-2xl border border-white/10 bg-white/5 p-2 shadow-[0_20px_50px_rgba(0,0,0,0.8),_0_0_40px_rgba(255,255,255,0.02)] backdrop-blur-2xl"
        >
          <div className="absolute -top-3 left-6 flex items-center space-x-1.5 bg-[#0b0f19] px-3 py-1 rounded-full border border-white/10 text-[9px] font-sans text-slate-400 uppercase tracking-wider font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
            <span>Platform Preview</span>
          </div>

          <div className="rounded-xl overflow-hidden bg-[#0c1222] border border-white/10 p-4 text-left grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Left Glass Panel */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-center border-b border-white/[0.05] pb-2">
                <span className="font-sans text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Liquidity Overview</span>
                <span className="text-[10px] text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full">+12.4%</span>
              </div>
              <div className="text-2xl font-bold text-white">$154,850</div>
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Cash Assets</span>
                  <span>$112,500</span>
                </div>
                <div className="h-1 bg-white/[0.08] rounded-full overflow-hidden">
                  <div className="w-[74%] h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Middle Insight Card */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <span className="font-sans text-[10px] text-slate-300 uppercase tracking-wider font-semibold">Assistant Feedback</span>
                </div>
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed font-sans mt-3">
                "We detected potential savings by reviewing recurring bill variations. Optimizing these categories could scale your monthly streak."
              </p>
              <div className="mt-4 border-t border-white/[0.05] pt-2 flex items-center justify-between text-[10px] text-slate-400 font-sans">
                <span>Suggestions:</span>
                <span>4 on-track</span>
              </div>
            </div>

            {/* Right Mini Graph Frame */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-4 flex flex-col justify-between">
              <div className="flex justify-between items-center text-[10px]">
                <span className="font-sans text-slate-400 uppercase tracking-wider font-semibold">Savings Efficiency</span>
                <span className="text-blue-400 font-sans font-semibold">12 Month Streak</span>
              </div>
              <div className="flex items-end justify-between h-14 px-2">
                {[30, 45, 35, 60, 50, 75, 90].map((h, i) => (
                  <div key={i} className="w-2.5 bg-blue-600 rounded-t-sm" style={{ height: `${h}%` }}></div>
                ))}
              </div>
              <div className="flex justify-between items-center text-[9px] text-slate-400 border-t border-white/[0.05] pt-2">
                <span>Efficiency Score:</span>
                <span className="text-white font-bold">92%</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature Bento Grid */}
      <section id="features" className="py-24 px-6 border-t border-white/[0.08] bg-[#0c1222] relative">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <div className="inline-block text-[10px] font-sans tracking-widest text-blue-400 bg-blue-950/30 px-3 py-1 border border-blue-500/20 rounded-full uppercase font-bold">
              Core Ledger Functions
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Designed for Financial Clarity</h2>
            <p className="text-slate-400 text-sm">
              FlowFinance integrates essential ledger modules with premium diagnostic tools for simple tracking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature Slot 1 */}
            <div className="group relative rounded-xl border border-white/10 bg-[#0b0f19] p-6 space-y-4 transition-all duration-200">
              <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Executive Dashboard</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Analyze net worth, liquidity indicators, investments, and expenses with elegant dynamic charting, simple metric widgets, and responsive filters.
              </p>
            </div>

            {/* Feature Slot 2 */}
            <div className="group relative rounded-xl border border-white/10 bg-[#0b0f19] p-6 space-y-4 transition-all duration-200">
              <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">AI Workspace Coach</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Connect directly with our server-side Gemini AI mentor. Real-time scanning identifies recurring leaks, anomaly trends, and allocation tips.
              </p>
            </div>

            {/* Feature Slot 3 */}
            <div className="group relative rounded-xl border border-white/10 bg-[#0b0f19] p-6 space-y-4 transition-all duration-200">
              <div className="w-10 h-10 rounded-lg bg-blue-950/50 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">Goal Systems & Streaks</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Create specific milestones like an emergency fund or car purchase. Calculate real mathematical timelines and unlock premium gamified trophies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cyber Trust & Security Banner */}
      <section id="security" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/[0.08]">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-md">
          <div className="space-y-4 max-w-xl text-left">
            <div className="flex items-center space-x-2 text-blue-400">
              <Shield className="w-5 h-5 text-blue-400" />
              <span className="font-sans text-xs font-semibold tracking-wider uppercase">Security Architecture</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Secure Ledger Framework</h2>
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
              Our local storage structures utilize complete sandbox division. This keeps your personal transaction ledger confidential and safe within your current device browser session.
            </p>
          </div>
          <div className="w-full md:w-auto flex-shrink-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white font-sans font-semibold text-xs tracking-wider rounded-lg shadow-md hover:bg-blue-700 transition-colors cursor-pointer"
            >
              Get Started Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08] bg-[#0b0f19] py-12 px-6 text-slate-500 font-sans text-xs tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center">
              <Sliders className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold tracking-tight text-sm">FlowFinance</span>
          </div>
          <div>© 2026 FlowFinance Inc. Simple Finance Organizers.</div>
          <div className="flex space-x-6 text-xs">
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-slate-400 uppercase font-semibold">v1.1.0</span>
          </div>
        </div>
      </footer>
      {/* Initialize Profile Setup & Onboarding Dialog */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-xl bg-[#0e1428] border border-white/10 rounded-2xl p-6 shadow-2xl space-y-6 my-8 text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setOnboardingPage(0);
                }}
                className="absolute top-4 right-4 p-1.5 hover:bg-white/5 border border-transparent hover:border-white/10 rounded-lg text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {onboardingPage === 0 ? (
                <>
                  <div className="space-y-1">
                    <div className="inline-flex items-center space-x-1.5 text-xs text-blue-400 font-mono uppercase tracking-wider font-semibold">
                      <Lock className="w-3.5 h-3.5" />
                      <span>SECURE CREDENTIALS CONSOLE</span>
                    </div>
                    <h2 className="text-xl font-bold text-white font-sans">
                      {authTab === 'login' ? 'Log In to FlowFinance' : 'Create Your Ledger Account'}
                    </h2>
                    <p className="text-xs text-slate-400 font-sans">
                      {authTab === 'login'
                        ? 'Enter your email credentials to access your financial companion workspace.'
                        : 'Register a credentials key to configure a new personal ledger dashboard.'}
                    </p>
                  </div>

                  {/* Toggle Mode Tab Selections */}
                  <div className="grid grid-cols-2 gap-2 p-1 bg-white/[0.03] border border-white/5 rounded-xl">
                    <button
                      type="button"
                      onClick={() => handleAuthTabChange('login')}
                      className={`py-2 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                        authTab === 'login'
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      Sign In / Log In
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAuthTabChange('signup')}
                      className={`py-2 text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                        authTab === 'signup'
                          ? 'bg-blue-600 text-white shadow-sm'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                      }`}
                    >
                      Create Account
                    </button>
                  </div>

                  {authTab === 'login' && (
                    <div className="p-3 rounded-lg border border-blue-500/10 bg-blue-950/10 text-[10.5px] text-blue-300 font-sans leading-relaxed">
                      💡 <strong>Demo Quick Access:</strong> Sign in with the default loaded credentials to instantly preview the interactive widgets, historical trends, and savings goals.
                    </div>
                  )}

                  <form onSubmit={handleLoginSubmit} className="space-y-4 font-sans">
                    {authTab === 'signup' && (
                      <div>
                        <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[8px] tracking-widest font-semibold">Display Name / Nickname</label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-3.5 h-3.5 text-zinc-500" />
                          <input
                            type="text"
                            required
                            placeholder="e.g., Alex Carter"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="w-full bg-[#030511] border border-white/[0.1] rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 text-xs"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[8px] tracking-widest font-semibold">Email Address *</label>
                        <input
                          type="email"
                          required
                          placeholder={authTab === 'login' ? 'daniel@flow.com' : 'e.g., you@domain.com'}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-[#030511] border border-white/[0.1] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[8px] tracking-widest font-semibold">Password *</label>
                        <input
                          type="password"
                          required
                          placeholder="••••••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full bg-[#030511] border border-white/[0.1] rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 text-xs"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col space-y-3 pt-4 border-t border-white/[0.05]">
                      <div className="flex space-x-3">
                        <button
                          type="button"
                          onClick={() => setIsModalOpen(false)}
                          className="flex-1 py-3 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-slate-350 transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-95 text-white font-mono font-bold tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer"
                        >
                          {authTab === 'login' ? 'Secure Log In' : 'Create Account'}
                        </button>
                      </div>

                      <div className="text-center">
                        <button
                          type="button"
                          onClick={() => handleAuthTabChange(authTab === 'login' ? 'signup' : 'login')}
                          className="text-xs text-blue-400 hover:text-blue-300 font-sans hover:underline cursor-pointer"
                        >
                          {authTab === 'login'
                            ? "Don't have an account? Switch to Create Account"
                            : "Already have an account? Switch to Log In"}
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              ) : (
                <div className="space-y-6">
                  {/* Stepper progress indicator dots */}
                  <div className="flex justify-between items-center bg-white/[0.03] border border-white/[0.05] px-4 py-2 rounded-xl text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                    <span>How To Use Instructions</span>
                    <div className="flex items-center space-x-2">
                      <span className={`w-2 h-2 rounded-full ${onboardingPage === 1 ? 'bg-blue-400 scale-110' : 'bg-slate-700'}`}></span>
                      <span className={`w-2 h-2 rounded-full ${onboardingPage === 2 ? 'bg-blue-400 scale-110' : 'bg-slate-700'}`}></span>
                      <span className={`w-2 h-2 rounded-full ${onboardingPage === 3 ? 'bg-blue-400 scale-110' : 'bg-slate-700'}`}></span>
                      <span className={`w-2 h-2 rounded-full ${onboardingPage === 4 ? 'bg-blue-400 scale-110' : 'bg-slate-700'}`}></span>
                    </div>
                    <span>{onboardingPage} / 4</span>
                  </div>

                  {/* Onboarding content renderer page by page */}
                  {onboardingPage === 1 && (
                    <motion.div
                      key="page-1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                        <BarChart3 className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white font-sans">Step 1: Your Executive Personal Ledger</h3>
                      <p className="text-xs text-slate-350 leading-relaxed font-sans">
                        Welcome! FlowFinance translates your complex statements into elegant, streamlined charts and indicators.
                      </p>
                      <ul className="space-y-2 text-slate-400 text-xs font-sans bg-white/[0.02] p-3 rounded-xl border border-white/[0.04]">
                        <li className="flex items-start space-x-2">
                          <span className="text-blue-400 font-mono mt-0.5">●</span>
                          <span>The <strong>Dashboard Overview</strong> showcases your liquid assets, investments progress, and immediate savings velocity.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-blue-400 font-mono mt-0.5">●</span>
                          <span>Use the collapsible dynamic sidebar menu to navigate across the platform quickly.</span>
                        </li>
                      </ul>
                    </motion.div>
                  )}

                  {onboardingPage === 2 && (
                    <motion.div
                      key="page-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-cyan-600/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                        <Cpu className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white font-sans">Step 2: AI-Powered Budget Management</h3>
                      <p className="text-xs text-slate-350 leading-relaxed font-sans">
                        Our intelligent assistant runs behind the scenes to guide your financial ceiling limits.
                      </p>
                      <ul className="space-y-2 text-slate-400 text-xs font-sans bg-white/[0.02] p-3 rounded-xl border border-white/[0.04]">
                        <li className="flex items-start space-x-2">
                          <span className="text-cyan-400 font-mono mt-0.5">●</span>
                          <span>The AI constantly watches over category targets (Food, Entertainment, Shopping) so you never overshoot.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-cyan-400 font-mono mt-0.5">●</span>
                          <span>Simply log single items or recurring bills, and the <strong>AI coach</strong> instantly creates structured step plans.</span>
                        </li>
                      </ul>
                    </motion.div>
                  )}

                  {onboardingPage === 3 && (
                    <motion.div
                      key="page-3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                        <Target className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white font-sans">Step 3: Track Streaks & Goals</h3>
                      <p className="text-xs text-slate-350 leading-relaxed font-sans">
                        Build outstanding habits by defining targets with mathematical, real-world deadlines.
                      </p>
                      <ul className="space-y-2 text-slate-400 text-xs font-sans bg-white/[0.02] p-3 rounded-xl border border-white/[0.04]">
                        <li className="flex items-start space-x-2">
                          <span className="text-indigo-400 font-mono mt-0.5">●</span>
                          <span>Set physical savings goals (Emergency Fund, Condo Deposit) and track progress coefficients.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-indigo-400 font-mono mt-0.5">●</span>
                          <span>Consistent logging boosts your <strong>Savings Streak</strong> multiplier visible right in your user badge.</span>
                        </li>
                      </ul>
                    </motion.div>
                  )}

                  {onboardingPage === 4 && (
                    <motion.div
                      key="page-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div className="w-12 h-12 rounded-xl bg-purple-600/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                        <Database className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-bold text-white font-sans">Step 4: Interactive Personal Notes</h3>
                      <p className="text-xs text-slate-350 leading-relaxed font-sans">
                        Keep tabs on weekly budgets, thoughts, or custom reminders.
                      </p>
                      <ul className="space-y-2 text-slate-400 text-xs font-sans bg-white/[0.02] p-3 rounded-xl border border-white/[0.04]">
                        <li className="flex items-start space-x-2">
                          <span className="text-purple-400 font-mono mt-0.5">●</span>
                          <span>Sync reflections, tag notes by category, and pin reminders directly to your dashboards.</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <span className="text-purple-400 font-mono mt-0.5">●</span>
                          <span>Search features index details instantly to find historic check points.</span>
                        </li>
                      </ul>
                    </motion.div>
                  )}

                  {/* Navigation Control Buttons */}
                  <div className="flex justify-between items-center pt-4 border-t border-white/[0.05]">
                    {onboardingPage > 1 ? (
                      <button
                        onClick={() => setOnboardingPage(prev => prev - 1)}
                        className="px-4 py-2.5 border border-white/10 hover:bg-white/5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-slate-300 transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                    ) : (
                      <div />
                    )}

                    <div className="flex space-x-2">
                      <button
                        onClick={handleLaunch}
                        className="px-4 py-2.5 hover:bg-white/5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase text-slate-400 transition-all cursor-pointer"
                      >
                        Skip Instructions
                      </button>

                      {onboardingPage < 4 ? (
                        <button
                          onClick={() => setOnboardingPage(prev => prev + 1)}
                          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer flex items-center space-x-1.5"
                        >
                          <span>Next</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={handleLaunch}
                          className="px-6 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-95 text-black font-mono font-bold tracking-wider uppercase rounded-xl transition-all shadow-md cursor-pointer"
                        >
                          Begin Journey
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
