import React, { useState } from 'react';
import { Target, PlusCircle, Calendar, Repeat, MessageCircleIcon, BrainCircuit, X, Compass, Award, Sparkles, ArrowLeft, Edit2 } from 'lucide-react';
import { FinancialGoal, SpendingCategory } from '../types';

interface GoalsViewProps {
  goals: FinancialGoal[];
  onAddGoal: (goal: Omit<FinancialGoal, 'id' | 'aiRecommendation'>) => void;
  onEditGoal?: (goal: FinancialGoal) => void;
  onAddFunds: (id: string, amount: number) => void;
  onUpdateGoalAiRec: (id: string, recommendation: string) => void;
  onGoBack: () => void;
}

export default function GoalsView({ goals, onAddGoal, onEditGoal, onAddFunds, onUpdateGoalAiRec, onGoBack }: GoalsViewProps) {
  // Goals form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [currentAmount, setCurrentAmount] = useState('');
  const [deadline, setDeadline] = useState(new Date(new Date().getFullYear() + 1, 11, 31).toISOString().split('T')[0]);
  const [category, setCategory] = useState<SpendingCategory>('Investments');
  const [notes, setNotes] = useState('');

  // Target adding funds state
  const [targetFundsId, setTargetFundsId] = useState<string | null>(null);
  const [fundAmount, setFundAmount] = useState('');

  // AI recommendations loading indicator state
  const [loadingGoalId, setLoadingGoalId] = useState<string | null>(null);

  const handleStartEdit = (goal: FinancialGoal) => {
    setEditingGoalId(goal.id);
    setTitle(goal.title);
    setTargetAmount(goal.targetAmount.toString());
    setCurrentAmount(goal.currentAmount.toString());
    setCategory(goal.category);
    setDeadline(goal.deadline);
    setNotes(goal.notes || '');
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !targetAmount) return;
    const targetVal = parseFloat(targetAmount);
    const startVal = parseFloat(currentAmount) || 0;
    if (isNaN(targetVal) || targetVal <= 0) return;

    if (editingGoalId && onEditGoal) {
      const existingGoal = goals.find(g => g.id === editingGoalId);
      if (existingGoal) {
        onEditGoal({
          ...existingGoal,
          title,
          targetAmount: targetVal,
          currentAmount: startVal,
          deadline,
          category,
          notes
        });
      }
    } else {
      onAddGoal({
        title,
        targetAmount: targetVal,
        currentAmount: startVal,
        deadline,
        category,
        notes
      });
    }

    // Reset Form
    setTitle('');
    setTargetAmount('');
    setCurrentAmount('');
    setNotes('');
    setEditingGoalId(null);
    setIsFormOpen(false);
  };

  const handleInjectFunds = (id: string) => {
    const amt = parseFloat(fundAmount);
    if (!isNaN(amt) && amt > 0) {
      onAddFunds(id, amt);
      setTargetFundsId(null);
      setFundAmount('');
    }
  };

  // Connects directly to the backend to generate dynamic advisor reports using Gemini 3.5-Flash
  const handleQueryAuraPlan = async (goal: FinancialGoal) => {
    setLoadingGoalId(goal.id);
    try {
      const response = await fetch('/api/ai/recommend-goal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goalTitle: goal.title,
          targetAmount: goal.targetAmount,
          currentAmount: goal.currentAmount,
          deadline: goal.deadline
        })
      });

      const data = await response.json();
      if (data.recommendation) {
        onUpdateGoalAiRec(goal.id, data.recommendation);
      }
    } catch (error) {
      console.error("AI Recommendation fetch failed:", error);
    } finally {
      setLoadingGoalId(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-white/[0.03] pb-6 gap-4">
        <div className="flex items-center space-x-3.5">
          <button
            onClick={onGoBack}
            className="p-2 border border-white/10 hover:bg-white/5 text-slate-300 hover:text-white rounded-lg transition-colors flex items-center justify-center cursor-pointer"
            title="Go Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white">Savings Goals</h1>
            <p className="text-xs text-slate-400 tracking-wider mt-1">Configure Target Goals & AI Timelines</p>
          </div>
        </div>
        <button
          onClick={() => {
            setEditingGoalId(null);
            setTitle('');
            setTargetAmount('');
            setCurrentAmount('');
            setNotes('');
            setDeadline(new Date(new Date().getFullYear() + 1, 11, 31).toISOString().split('T')[0]);
            setCategory('Investments');
            setIsFormOpen(true);
          }}
          className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-black text-xs font-mono font-bold tracking-wider rounded-xl transition-all hover:scale-[1.03] shadow-[0_0_15px_rgba(6,182,212,0.25)] cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-black" />
          <span>ADD NEW GOAL</span>
        </button>
      </div>

      {/* Main Grid display of goals */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {goals.map((g) => {
          const percent = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
          const deficit = Math.max(0, g.targetAmount - g.currentAmount);
          const yearsRemaining = (new Date(g.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 365);
          const isAuraLoading = loadingGoalId === g.id;

          return (
            <div key={g.id} className="rounded-3xl border border-white/[0.04] bg-gradient-to-b from-[#101435]/50 to-[#060814]/90 p-6 flex flex-col justify-between space-y-6 relative overflow-hidden group hover:border-cyan-500/25 transition-all">
              {/* Dynamic Glow decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-500/5 to-transparent blur-xl pointer-events-none"></div>

              {/* Header metrics */}
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/30 px-2.5 py-0.5 rounded-full border border-cyan-500/20 uppercase tracking-widest">
                    {g.category}
                  </span>
                  <div className="flex items-center space-x-3.5">
                    <button
                      onClick={() => handleStartEdit(g)}
                      className="text-zinc-500 hover:text-cyan-400 transition-colors p-1 cursor-pointer"
                      title="Edit Goal"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono text-zinc-500 text-[10px] flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Target: {g.deadline}</span>
                    </span>
                  </div>
                </div>
                <h3 className="font-sans font-extrabold text-lg text-slate-100 pt-1.5">{g.title}</h3>
                {g.notes && <p className="text-zinc-500 text-xs leading-relaxed font-sans mt-1 pr-4">{g.notes}</p>}
              </div>

               {/* Progress gauge area */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-zinc-400">
                  <span>Saved so far: <strong>${g.currentAmount.toLocaleString()}</strong></span>
                  <span>Target: ${g.targetAmount.toLocaleString()}</span>
                </div>
                <div className="h-2.5 bg-white/[0.04] rounded-full overflow-hidden relative">
                  <div className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 rounded-full" style={{ width: `${percent}%` }}></div>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-zinc-550 pt-0.5">
                  <span>Still needed: ${deficit.toLocaleString()}</span>
                  <span className="text-emerald-400 font-bold">{percent}% achieved</span>
                </div>
              </div>

              {/* Active AI Recommendation plan box */}
              <div className="p-4 rounded-2xl border border-purple-500/15 bg-purple-950/15 relative">
                <div className="flex items-center space-x-2 text-purple-400 mb-2">
                  <BrainCircuit className="w-4 h-4 text-purple-400" />
                  <span className="font-sans uppercase tracking-wider text-[10px] font-bold">Coach suggestions</span>
                </div>

                {g.aiRecommendation ? (
                  <p className="text-xs text-slate-450 leading-relaxed whitespace-pre-wrap">{g.aiRecommendation}</p>
                ) : (
                  <p className="text-[11px] text-zinc-500 leading-relaxed">No custom plan drafted yet. Tap the button below to get suggestions from your assistant.</p>
                )}

                <div className="mt-3 text-right">
                  <button
                    onClick={() => handleQueryAuraPlan(g)}
                    disabled={isAuraLoading}
                    className="inline-flex items-center space-x-1.5 font-sans text-xs text-blue-400 hover:text-white uppercase font-bold text-right cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-pulse text-blue-400" />
                    <span>{isAuraLoading ? "Drafting Insights..." : "Get Action Plan"}</span>
                  </button>
                </div>
              </div>

              {/* Bottom adjustments, add funds */}
              <div className="pt-4 border-t border-white/[0.04] flex items-center justify-between text-xs font-sans">
                {targetFundsId === g.id ? (
                  <div className="flex items-center space-x-2 w-full">
                    <input
                      type="number"
                      placeholder="Amount ($)"
                      value={fundAmount}
                      onChange={(e) => setFundAmount(e.target.value)}
                      className="w-full bg-[#030511] border border-white/10 rounded-lg px-3 py-2 text-slate-200"
                    />
                    <button
                      onClick={() => handleInjectFunds(g.id)}
                      className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg cursor-pointer"
                    >
                      ADD
                    </button>
                    <button
                      onClick={() => setTargetFundsId(null)}
                      className="p-2 text-zinc-550 hover:text-white cursor-pointer"
                    >
                      CANCEL
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="text-[10px] text-zinc-500">Ready to add more savings</span>
                    <button
                      onClick={() => setTargetFundsId(g.id)}
                      className="font-bold text-blue-400 hover:underline hover:text-white cursor-pointer"
                    >
                      ADD FUNDS
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Adding Goal overlay panel */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#070b1e] border border-white/[0.08] rounded-2xl w-full max-w-md p-6 relative overflow-hidden text-xs">
            {/* Top accent wire */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-600"></div>

            <div className="flex justify-between items-center pb-4 border-b border-white/[0.04] mb-4">
              <div className="flex items-center space-x-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-sans">
                  {editingGoalId ? 'Edit Savings Goal' : 'Add New Goal'}
                </h3>
              </div>
              <button 
                type="button"
                onClick={() => {
                  setIsFormOpen(false);
                  setEditingGoalId(null);
                }} 
                className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/[0.1] rounded-lg transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5 text-zinc-300" />
              </button>
            </div>

             <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Goal Title</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Emergency Fund / Tech Savings" 
                  className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Target Amount ($)</label>
                  <input 
                    type="number" 
                    value={targetAmount} 
                    onChange={(e) => setTargetAmount(e.target.value)}
                    placeholder="25000" 
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Current Savings ($)</label>
                  <input 
                    type="number" 
                    value={currentAmount} 
                    onChange={(e) => setCurrentAmount(e.target.value)}
                    placeholder="5000" 
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Target Date</label>
                  <input 
                    type="date" 
                    value={deadline} 
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-slate-200 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Category</label>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value as SpendingCategory)}
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-slate-200 cursor-pointer"
                  >
                    <option value="Investments">Investments / Staking</option>
                    <option value="Transport">Transport / vehicles</option>
                    <option value="Shopping">Shopping Projects</option>
                    <option value="Education">Education Tuition</option>
                    <option value="Food">Food Storage</option>
                    <option value="Bills">Real Estate Bills / Core</option>
                    <option value="Other">Other targets</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-zinc-405 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Notes</label>
                <textarea 
                  value={notes} 
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Saved for emergencies or future projects." 
                  className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200 h-16 resize-none"
                />
              </div>

               <div className="flex space-x-3 mt-4">
                 <button 
                   type="button"
                   onClick={() => {
                     setIsFormOpen(false);
                     setEditingGoalId(null);
                   }}
                   className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-zinc-300 font-sans font-medium rounded-xl transition-all cursor-pointer text-center"
                 >
                   Cancel
                 </button>
                 <button 
                   type="submit"
                   className="flex-[2] py-3 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-sans font-bold tracking-wider rounded-xl hover:scale-[1.01] transition-transform shadow-[0_4px_20px_rgba(6,182,212,0.3)] cursor-pointer text-center"
                 >
                   {editingGoalId ? 'SAVE CHANGES' : 'CREATE GOAL'}
                 </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
