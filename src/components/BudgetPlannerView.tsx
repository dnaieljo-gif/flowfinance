import React, { useState } from 'react';
import { Sliders, AlertTriangle, ShieldCheck, HelpCircle, Save, Sparkles, TrendingUp, DollarSign } from 'lucide-react';
import { Budget, SpendingCategory, Transaction } from '../types';

interface BudgetPlannerViewProps {
  budgets: Budget[];
  transactions: Transaction[];
  onUpdateBudget: (id: string, limitAmount: number) => void;
}

export default function BudgetPlannerView({ budgets, transactions, onUpdateBudget }: BudgetPlannerViewProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editLimit, setEditLimit] = useState('');

  // Map our dynamic live spent values from transaction logs directly
  const getDynamicSpent = (category: SpendingCategory, staticSpent: number) => {
    const liveSpent = transactions
      .filter(t => t.type === 'expense' && t.category === category)
      .reduce((acc, current) => acc + current.amount, 0);
    return liveSpent > 0 ? liveSpent : staticSpent;
  };

  const handleEditInit = (b: Budget) => {
    setEditingId(b.id);
    setEditLimit(b.limitAmount.toString());
  };

  const handleSave = (id: string) => {
    const limitNum = parseFloat(editLimit);
    if (!isNaN(limitNum) && limitNum > 0) {
      onUpdateBudget(id, limitNum);
    }
    setEditingId(null);
  };

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.03] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white">Budget Planner</h1>
          <p className="text-xs text-slate-400 font-mono uppercase tracking-widest mt-1">Set, Adjust & Enforce Category Limits</p>
        </div>
      </div>

      {/* Budget list cards array */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.map((b) => {
          const dynamicSpent = getDynamicSpent(b.category, b.spentAmount);
          const percent = Math.min(100, Math.round((dynamicSpent / b.limitAmount) * 100));
          const isCritical = percent >= 85;
          const isEditing = editingId === b.id;

          return (
            <div 
              key={b.id} 
              className={`rounded-2xl border bg-gradient-to-b from-[#101435]/50 to-[#060814]/90 p-5 space-y-4 shadow-sm group hover:scale-[1.01] transition-transform duration-200 ${
                isCritical ? 'border-red-500/20 hover:border-red-500/40 shadow-[0_0_15px_rgba(239,68,68,0.05)]' : 'border-white/[0.04] hover:border-cyan-500/35'
              }`}
            >
              {/* Card top */}
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-sans font-bold text-sm text-slate-100">{b.category}</h3>
                  <div className="text-[10px] text-zinc-500 font-mono uppercase mt-0.5">Category Budget Limit</div>
                </div>

                {isCritical && (
                  <span className="inline-flex items-center space-x-1 font-mono text-[9px] bg-red-500/10 text-red-400 px-2.5 py-0.5 rounded-full border border-red-500/25 select-none animate-pulse">
                    <AlertTriangle className="w-3 h-3 text-red-400" />
                    <span>HIGH PACE</span>
                  </span>
                )}
              </div>

              {/* Progress gauge bar */}
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-zinc-400">Spent: <strong className="text-slate-100">${dynamicSpent.toLocaleString()}</strong></span>
                  <span className="text-zinc-550">Limit: ${b.limitAmount.toLocaleString()}</span>
                </div>
                <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden relative">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      percent >= 100 ? 'bg-gradient-to-r from-red-600 to-red-400' :
                      percent >= 85 ? 'bg-gradient-to-r from-amber-500 to-red-500' :
                      'bg-gradient-to-r from-cyan-400 via-blue-500 to-blue-600'
                    }`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
                <div className="text-[10px] font-mono text-right text-zinc-500">{percent}% Used</div>
              </div>

              {/* Action configure line */}
              <div className="border-t border-white/[0.04] pt-3.5 flex items-center justify-between text-xs font-mono">
                {isEditing ? (
                  <div className="flex items-center space-x-2 w-full">
                    <input 
                      type="number" 
                      value={editLimit}
                      onChange={(e) => setEditLimit(e.target.value)}
                      className="w-full bg-[#040614] border border-cyan-500/30 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-0 text-slate-200 font-bold"
                      placeholder="New limit"
                    />
                    <button 
                      onClick={() => handleSave(b.id)}
                      className="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-black hover:scale-[1.03]"
                      title="Save limit changes"
                    >
                      <Save className="w-3.5 h-3.5 text-black" />
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="text-[10px] text-zinc-550">Limits can be adjusted</span>
                    <button 
                      onClick={() => handleEditInit(b)}
                      className="text-[10px] font-bold text-cyan-400 hover:underline hover:text-white cursor-pointer"
                    >
                      Adjust Limit
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
