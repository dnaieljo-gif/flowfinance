import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PiggyBank, 
  LineChart, 
  Sparkles, 
  ArrowUpRight, 
  Compass, 
  Brain, 
  PlusCircle, 
  TrendingUp as FlowTrend,
  Award,
  Zap,
  ChevronRight
} from 'lucide-react';
import { Transaction, Budget, FinancialGoal, UserProfile, SpendingCategory, TransactionType } from '../types';

interface DashboardViewProps {
  transactions: Transaction[];
  budgets: Budget[];
  goals: FinancialGoal[];
  user: UserProfile;
  onAddTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
  onNavigateToView: (view: any) => void;
}

export default function DashboardView({ 
  transactions, 
  budgets, 
  goals, 
  user, 
  onAddTransaction,
  onNavigateToView 
}: DashboardViewProps) {
  // Quick manual transaction trigger state
  const [quickTitle, setQuickTitle] = useState('');
  const [quickAmount, setQuickAmount] = useState('');
  const [quickType, setQuickType] = useState<TransactionType>('expense');
  const [quickCategory, setQuickCategory] = useState<SpendingCategory>('Food');
  const [successMsg, setSuccessMsg] = useState(false);

  // Compute stats on-the-fly from actual transaction database
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, current) => acc + current.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, current) => acc + current.amount, 0);

  const baselineLiquidity = typeof user.baselineLiquidity === 'number' ? user.baselineLiquidity : 24500; // Stateful reservoir
  const currentBalance = baselineLiquidity + totalIncome - totalExpense;

  const baselineInvestments = typeof user.baselineInvestments === 'number' ? user.baselineInvestments : 82500; // Stateful fund
  const userInvestments = baselineInvestments + transactions
    .filter(t => t.type === 'expense' && t.category === 'Investments')
    .reduce((acc, current) => acc + current.amount, 0);

  const netWorth = currentBalance + userInvestments;
  const generalSavingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 18;

  // Handle addition
  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickTitle || !quickAmount) return;
    const amountVal = parseFloat(quickAmount);
    if (isNaN(amountVal) || amountVal <= 0) return;

    onAddTransaction({
      title: quickTitle,
      amount: amountVal,
      type: quickType,
      category: quickCategory,
      isRecurring: false
    });

    setQuickTitle('');
    setQuickAmount('');
    setSuccessMsg(true);
    setTimeout(() => setSuccessMsg(false), 2000);
  };

  // Generate automated insights based on stats
  const getDynamicInsight = () => {
    if (generalSavingsRate > 35) {
      return {
        title: "Strong Savings Rate",
        text: `Your current savings rate is high (${generalSavingsRate}%). Maintaining this pace will help you reach your goals ahead of schedule.`,
        color: "text-emerald-400",
        border: "border-emerald-500/20",
        bg: "from-emerald-950/15 to-zinc-950/20"
      };
    } else if (generalSavingsRate < 10) {
      return {
        title: "High Spending Alert",
        text: `Your savings rate is low (${generalSavingsRate}%). Reviewing your variable expenses, such as entertainment and shopping, could help free up savings.`,
        color: "text-rose-400",
        border: "border-rose-500/20",
        bg: "from-rose-950/15 to-zinc-950/20"
      };
    } else {
      return {
        title: "Stable Savings Pace",
        text: `Your savings rate is on track (${generalSavingsRate}%). Continue maintaining this balanced pacing to reach your active financial goals.`,
        color: "text-blue-400",
        border: "border-blue-500/10",
        bg: "from-blue-950/10 to-zinc-950/10"
      };
    }
  };

  const insight = getDynamicInsight();

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Formal and Simple Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-white">
            Welcome back, {user.displayName || 'Daniel'}
          </h1>
          <p className="text-sm text-slate-400 font-sans mt-1">
            Here is your financial ledger overview for today.
          </p>
        </div>

        {/* Quiet and formal financial health quotient */}
        <div className="flex items-center space-x-3 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
          <TrendingUp className="w-4 h-4 text-blue-400" />
          <div>
            <div className="text-[10px] uppercase text-slate-400 tracking-wider">Health Index</div>
            <div className="text-sm font-bold text-slate-100 flex items-center space-x-1">
              <span>{user.financialHealthScore}%</span>
              <span className="text-[10px] text-slate-400 font-normal">/ Optimal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quiet, Formal Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Liquidity Base */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-sans font-semibold text-slate-400 uppercase tracking-wider">Cash & Liquidity</span>
            <DollarSign className="w-4 h-4 text-slate-400" />
          </div>
          <div className="mt-4 text-2xl font-bold font-sans text-white tracking-tight">
            ${currentBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="mt-2 text-[10px] font-sans text-slate-400">
            <span>Stable balance maintained</span>
          </div>
        </div>

        {/* Month Salary Inflows */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-sans font-semibold text-slate-400 uppercase tracking-wider">Monthly Inflow</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-4 text-2xl font-bold font-sans text-white tracking-tight">
            ${totalIncome.toLocaleString()}
          </div>
          <div className="mt-2 text-[10px] font-sans text-emerald-400">
            <span>Verified recurring deposits</span>
          </div>
        </div>

        {/* Expenses */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-5 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-sans font-semibold text-slate-400 uppercase tracking-wider">Monthly Outflow</span>
            <TrendingDown className="w-4 h-4 text-red-400" />
          </div>
          <div className="mt-4 text-2xl font-bold font-sans text-white tracking-tight">
            ${totalExpense.toLocaleString()}
          </div>
          <div className="mt-2 text-[10px] font-sans text-slate-400">
            <span>Expenses tracked this period</span>
          </div>
        </div>

        {/* Investments Base */}
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0f172a]/10 p-5 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-sans font-semibold text-slate-400 uppercase tracking-wider">Investments File</span>
            <LineChart className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="mt-4 text-2xl font-bold font-sans text-white tracking-tight">
            ${userInvestments.toLocaleString()}
          </div>
          <div className="mt-2 text-[10px] font-sans text-slate-400">
            <span>Long-term assets valued</span>
          </div>
        </div>
      </div>

      {/* Net Worth growth timeline indicator */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center">
            <PiggyBank className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="text-[10px] font-sans uppercase text-slate-400 tracking-wider">Total Net Worth</div>
            <div className="text-xl font-bold text-slate-100">${netWorth.toLocaleString()}</div>
          </div>
        </div>
        <div className="flex space-x-2 text-right">
          <div className="text-slate-400 text-[10px] font-sans uppercase">Liquidity Ratio</div>
          <div className="text-blue-400 text-xs font-sans font-semibold">Stable Profile</div>
        </div>
      </div>

      {/* Dynamic Financial Assistant Tip Banner */}
      <div className="p-5 rounded-xl border border-white/10 bg-white/5 relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 z-10">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-slate-400" />
            <span className="text-[10px] font-sans font-semibold tracking-wider text-slate-400 uppercase">Assistant Advisor</span>
          </div>
          <h4 className="font-bold text-sm text-slate-100">{insight.title}</h4>
          <p className="text-xs text-slate-400 max-w-3xl leading-relaxed">{insight.text}</p>
        </div>
        <div>
          <button 
            onClick={() => onNavigateToView('ai-coach')} 
            className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-medium text-slate-200 rounded-lg transition-colors"
          >
            Consult Assistant
          </button>
        </div>
      </div>

      {/* Structured Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Log Transaction Form */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-xl relative">
          <h3 className="text-sm font-bold font-sans text-slate-200 mb-4 border-b border-white/[0.08] pb-2">Log Transaction</h3>
          
          <form onSubmit={handleQuickSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 font-sans uppercase mb-1.5 text-[9px] tracking-wider font-semibold">Transaction Name</label>
              <input 
                type="text" 
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder="e.g. Weekly Groceries" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 font-sans"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 font-sans uppercase mb-1.5 text-[9px] tracking-wider font-semibold">Amount ($)</label>
                <input 
                  type="number" 
                  step="0.01"
                  min="0.01"
                  value={quickAmount}
                  onChange={(e) => setQuickAmount(e.target.value)}
                  placeholder="250.00" 
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 font-mono"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-400 font-sans uppercase mb-1.5 text-[9px] tracking-wider font-semibold">Type</label>
                <select 
                  value={quickType}
                  onChange={(e) => {
                    const selectedVal = e.target.value as TransactionType;
                    setQuickType(selectedVal);
                    if (selectedVal === 'income') {
                      setQuickCategory('Salary');
                    } else {
                      setQuickCategory('Food');
                    }
                  }}
                  className="w-full bg-[#181f30] border border-white/10 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 cursor-pointer"
                >
                  <option value="expense">Expense (-)</option>
                  <option value="income">Income (+)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-400 font-sans uppercase mb-1.5 text-[9px] tracking-wider font-semibold">
                {quickType === 'income' ? 'Income Category' : 'Spending Category'}
              </label>
              <select 
                value={quickCategory}
                onChange={(e) => setQuickCategory(e.target.value as SpendingCategory)}
                className="w-full bg-[#181f30] border border-white/10 rounded-lg px-3 py-20 focus:outline-none focus:ring-1 focus:ring-blue-500 text-slate-200 cursor-pointer"
                style={{ paddingBottom: '8px', paddingTop: '8px' }}
              >
                {quickType === 'income' ? (
                  <>
                    <option value="Salary">Salary</option>
                    <option value="Side Hustle">Side Hustle / Gig</option>
                    <option value="Gift">Gift</option>
                    <option value="Refund">Refund</option>
                    <option value="Investments">Investments Inflow</option>
                    <option value="Other">Other Income</option>
                  </>
                ) : (
                  <>
                    <option value="Food">Food & Groceries</option>
                    <option value="Shopping">Shopping & Retail</option>
                    <option value="Transport">Transport</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Education">Education</option>
                    <option value="Bills">Bills & Utilities</option>
                    <option value="Investments">Investments Outflow</option>
                    <option value="Other">Other Expenses</option>
                  </>
                )}
              </select>
            </div>

            <button 
              type="submit" 
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-sans font-semibold text-xs tracking-wide transition-colors shadow-sm"
            >
              Save Transaction
            </button>
            {successMsg && (
              <div className="text-center font-sans text-[10px] text-emerald-400 font-semibold tracking-wider animate-pulse mt-2">
                ✔ Transaction saved successfully
              </div>
            )}
          </form>
        </div>

        {/* Active Capital Goals progress tracking */}
        <div className="bg-white/5 border border-white/10 p-5 rounded-xl lg:col-span-2 text-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-2 mb-4">
              <h3 className="text-sm font-bold font-sans text-slate-200">Financial Goals Status</h3>
              <button 
                onClick={() => onNavigateToView('goals')} 
                className="font-sans text-xs text-blue-400 hover:underline flex items-center space-x-1"
              >
                <span>View All Goals</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-4">
              {goals.slice(0, 2).map((g) => {
                const percent = Math.min(100, Math.round((g.currentAmount / g.targetAmount) * 100));
                return (
                  <div key={g.id} className="p-3.5 bg-white/5 border border-white/10 rounded-lg hover:border-white/20 transition-all">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-bold text-slate-200">{g.title}</span>
                      <span className="font-mono text-xs text-blue-400">{percent}%</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400 font-sans mb-2">
                      <span>Liquid balance: ${g.currentAmount.toLocaleString()}</span>
                      <span>Target goal: ${g.targetAmount.toLocaleString()}</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${percent}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-4 p-3 border border-white/10 bg-white/5 rounded-lg flex items-center justify-between text-[11px]">
            <div className="flex items-center space-x-2 text-slate-300">
              <Award className="w-4 h-4 text-yellow-500" />
              <span>Current Savings Streak active. Keep compounding your monthly reserves.</span>
            </div>
            <span className="font-sans text-[10px] font-bold text-slate-200 bg-white/10 px-2 py-0.5 rounded">STREAK: {user.savingsStreak}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
