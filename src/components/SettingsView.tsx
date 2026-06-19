import React, { useState } from 'react';
import { Settings, Shield, User, RefreshCw, Sparkles, Key, Check, Info, Lock } from 'lucide-react';
import { UserProfile } from '../types';

interface SettingsViewProps {
  user: UserProfile;
  onUpdateProfile: (profile: Partial<UserProfile>) => void;
  onResetDatabase: (mode: 'demo' | 'fresh') => void;
}

export default function SettingsView({ user, onUpdateProfile, onResetDatabase }: SettingsViewProps) {
  // Profile local states
  const [name, setName] = useState(user.displayName || '');
  const [email, setEmail] = useState(user.email || '');
  const [photo, setPhoto] = useState(user.photoURL || '');
  const [savingsGoal, setSavingsGoal] = useState(user.monthlySavingsGoal?.toString() || '1000');
  const [startingCash, setStartingCash] = useState((user.baselineLiquidity || 0).toString());
  const [startingInvest, setStartingInvest] = useState((user.baselineInvestments || 0).toString());
  const [successMsg, setSuccessMsg] = useState(false);

  // Synchronize on user prop changes (important for real-time sandbox resets)
  React.useEffect(() => {
    setName(user.displayName || '');
    setEmail(user.email || '');
    setPhoto(user.photoURL || '');
    setSavingsGoal(user.monthlySavingsGoal?.toString() || '1000');
    setStartingCash((user.baselineLiquidity || 0).toString());
    setStartingInvest((user.baselineInvestments || 0).toString());
  }, [user]);

  // Security elements state
  const [cloudSync, setCloudSync] = useState(false);
  const [encryptionLevel, setEncryptionLevel] = useState('quantum-aes-256');

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedGoal = parseFloat(savingsGoal);
    const parsedCash = parseFloat(startingCash);
    const parsedInvest = parseFloat(startingInvest);

    onUpdateProfile({
      displayName: name,
      email: email,
      photoURL: photo,
      monthlySavingsGoal: !isNaN(parsedGoal) ? parsedGoal : user.monthlySavingsGoal,
      baselineLiquidity: !isNaN(parsedCash) ? parsedCash : user.baselineLiquidity,
      baselineInvestments: !isNaN(parsedInvest) ? parsedInvest : user.baselineInvestments
    });

    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fade-in text-left text-xs">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.03] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white">System Config</h1>
          <p className="text-xs text-slate-400 font-mono uppercase tracking-widest mt-1">Configure user profile, encryption thresholds & resets</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Column 1: Profile configurations form */}
        <div className="lg:col-span-2 bg-[#070b1e]/60 border border-white/[0.04] p-6 rounded-3xl space-y-4">
          <h3 className="text-sm font-bold font-mono tracking-wider text-zinc-300 uppercase mb-2 flex items-center space-x-2">
            <User className="w-4.5 h-4.5 text-cyan-400" />
            <span>Profile settings</span>
          </h3>

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-500 font-mono uppercase mb-1.5 text-[8px] tracking-wider">Display Name</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#030511] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-zinc-500 font-mono uppercase mb-1.5 text-[8px] tracking-wider">Associated Email</label>
                <input 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#030511] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-500 font-mono uppercase mb-1.5 text-[8px] tracking-wider">Profile Avatar Image Link</label>
                <input 
                  type="url" 
                  value={photo} 
                  onChange={(e) => setPhoto(e.target.value)}
                  className="w-full bg-[#030511] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-zinc-500 font-mono uppercase mb-1.5 text-[8px] tracking-wider">Monthly Savings Target ($)</label>
                <input 
                  type="number" 
                  value={savingsGoal} 
                  onChange={(e) => setSavingsGoal(e.target.value)}
                  className="w-full bg-[#030511] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200 font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-blue-400 font-mono uppercase mb-1.5 text-[8px] tracking-wider">Starting Cash Balance ($)</label>
                <input 
                  type="number" 
                  value={startingCash} 
                  onChange={(e) => setStartingCash(e.target.value)}
                  className="w-full bg-blue-500/5 border border-blue-500/15 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-255 font-mono"
                />
              </div>
              <div>
                <label className="block text-indigo-400 font-mono uppercase mb-1.5 text-[8px] tracking-wider">Starting Investment Portfolio ($)</label>
                <input 
                  type="number" 
                  value={startingInvest} 
                  onChange={(e) => setStartingInvest(e.target.value)}
                  className="w-full bg-indigo-500/5 border border-indigo-500/15 rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-255 font-mono"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="px-5 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-mono font-bold tracking-wider rounded-xl hover:scale-[1.01] transition-transform shadow-[0_4px_15px_rgba(6,182,212,0.15)] cursor-pointer"
            >
              RECORD PROFILE COEFFICIENT
            </button>
            {successMsg && (
              <span className="ml-4 font-mono text-[10px] text-[#00ffcc] font-bold tracking-wider animate-pulse inline-block">
                ✔ PREFERENCES INJECTED SUCCESSFULLY
              </span>
            )}
          </form>
        </div>

        {/* Column 2: System resets & Crypto Security details */}
        <div className="space-y-6">
          
          {/* Security details block */}
          <div className="bg-[#070b1e]/60 border border-white/[0.04] p-5 rounded-3xl space-y-4">
            <h3 className="text-sm font-bold font-mono tracking-wider text-zinc-300 uppercase mb-1 flex items-center space-x-2">
              <Shield className="w-4.5 h-4.5 text-purple-400" />
              <span>Security Protocols</span>
            </h3>

            <div className="space-y-3 font-mono text-[10px]">
              <div className="flex items-center justify-between p-3 bg-white/[0.02] border border-white/[0.03] rounded-xl">
                <span className="text-zinc-400">Ledger Cryptography:</span>
                <span className="text-[#00ffcc] font-bold uppercase">{encryptionLevel}</span>
              </div>

              {/* Firestore Cloud Synchronizer toggle display */}
              <div className="p-3.5 bg-[#030511] border border-white/[0.04] rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Lock className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="text-xs">Secure Firestore Cloud Sync</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={cloudSync}
                    onChange={(e) => setCloudSync(e.target.checked)}
                    className="w-4 h-4 text-cyan-500 bg-[#030512] border-white/[0.1] rounded"
                  />
                </div>
                <p className="text-[9px] text-zinc-500 leading-normal font-sans">
                  Enable secure syncing with Firestore database rules and persistent auth levels. Automatically secures individual profiles.
                </p>
              </div>
            </div>
          </div>

          {/* Database resets */}
          <div className="bg-[#070b1e]/60 border border-white/[0.04] p-5 rounded-3xl space-y-3 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold font-mono tracking-wider text-zinc-300 uppercase flex items-center space-x-2">
                <RefreshCw className="w-4.5 h-4.5 text-zinc-500" />
                <span>Simulation Sandbox Reset</span>
              </h3>
              <p className="text-[11px] text-zinc-500 leading-relaxed font-sans mt-2">
                Manage sandbox state parameters to either trace simulated records or start a clean-slate logging budget at $0.
              </p>
            </div>
            
            <div className="space-y-2.5">
              <button
                onClick={() => {
                  if (window.confirm("Restore original premium preset records? Any custom additions will be replaced with demo logs.")) {
                    onResetDatabase('demo');
                  }
                }}
                className="w-full py-2.5 hover:bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:text-white rounded-xl font-mono text-[9px] tracking-wider transition-all cursor-pointer"
              >
                RESTORE FACTORY DEMO DATA
              </button>

              <button
                onClick={() => {
                  if (window.confirm("Are you sure you want to reset everything to 0? This clears all cash assets, balances, and ledger logs for a fresh user start.")) {
                    onResetDatabase('fresh');
                  }
                }}
                className="w-full py-2.5 hover:bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:text-white rounded-xl font-mono text-[9px] tracking-wider transition-all cursor-pointer"
              >
                ZERO-OUT ALL DATA (START FRESH)
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
