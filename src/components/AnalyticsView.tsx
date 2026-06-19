import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  AreaChart, 
  Area,
  ComposedChart
} from 'recharts';
import { BrainCircuit, Activity, BarChart3, TrendingUp, DollarSign, PieChart as PieIcon, ShieldAlert } from 'lucide-react';
import { Transaction, Budget, UserProfile, SpendingCategory } from '../types';

interface AnalyticsViewProps {
  transactions: Transaction[];
  budgets: Budget[];
  user: UserProfile;
}

// Custom Elegant Tooltip for Recharts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#151c2c] border border-white/10 p-3 rounded-lg shadow-lg font-sans text-xs">
        <p className="font-semibold text-slate-100 mb-1 border-b border-white/[0.05] pb-1">{label}</p>
        {payload.map((item: any, idx: number) => (
          <p key={idx} style={{ color: item.color || item.fill }} className="flex justify-between items-center gap-4">
            <span className="text-slate-400 capitalize">{item.name}:</span>
            <span className="font-bold">${item.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsView({ transactions, budgets, user }: AnalyticsViewProps) {
  // 1. Current user transactions calculations
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, current) => acc + current.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, current) => acc + current.amount, 0);

  // 2. Formulating Historical Trajectory data (pre-computed with current live month mapped dynamically)
  const isFresh = user.baselineLiquidity === 0 && user.baselineInvestments === 0 && transactions.length === 0;
  const currentNetWorth = (user.baselineLiquidity || 0) + (user.baselineInvestments || 0) + totalIncome - totalExpense;

  const historicalTrajectoryData = isFresh ? [
    { month: 'Start', income: 0, expenses: 0, savings: 0, netWorth: 0 },
    { month: 'Jun (Live)', income: totalIncome, expenses: totalExpense, savings: totalIncome - totalExpense, netWorth: currentNetWorth }
  ] : [
    { month: 'Jan', income: 4800, expenses: 3200, savings: 1600, netWorth: Math.max(0, (user.baselineLiquidity || 24500) + (user.baselineInvestments || 82500) - 14150) },
    { month: 'Feb', income: 4900, expenses: 3400, savings: 1500, netWorth: Math.max(0, (user.baselineLiquidity || 24500) + (user.baselineInvestments || 82500) - 12650) },
    { month: 'Mar', income: 5100, expenses: 3100, savings: 2000, netWorth: Math.max(0, (user.baselineLiquidity || 24500) + (user.baselineInvestments || 82500) - 10650) },
    { month: 'Apr', income: 5050, expenses: 3950, savings: 1100, netWorth: Math.max(0, (user.baselineLiquidity || 24500) + (user.baselineInvestments || 82500) - 9550) },
    { month: 'May', income: 5200, expenses: 3600, savings: 1600, netWorth: Math.max(0, (user.baselineLiquidity || 24500) + (user.baselineInvestments || 82500) - 7950) },
    { month: 'Jun (Live)', income: totalIncome || 5400, expenses: totalExpense || 3900, savings: (totalIncome - totalExpense) || 1500, netWorth: currentNetWorth || 107000 }
  ];

  // 3. Spending by Sector/Category calculation for the Pie Chart
  const categories: SpendingCategory[] = [
    'Food', 'Shopping', 'Transport', 'Entertainment', 'Education', 'Bills', 'Investments', 'Other'
  ];

  const pieColors = {
    Food: '#f97316',        // Orange
    Shopping: '#ec4899',    // Pink
    Transport: '#3b82f6',   // Blue
    Entertainment: '#a855f7', // Purple
    Education: '#aa80ff',   // Indigo Light
    Bills: '#eab308',       // Yellow
    Investments: '#06b6d4', // Cyan
    Other: '#71717a'        // Zinc
  };

  const spendingByCategoryMap = categories.map(cat => {
    // Look at actual transaction totals, fallback to existing budget spent if 0 to avoid empty sectors
    let val = transactions
      .filter(t => t.type === 'expense' && t.category === cat)
      .reduce((acc, current) => acc + current.amount, 0);
    
    if (val === 0) {
      val = budgets.find(b => b.category === cat)?.spentAmount || 0;
    }

    return {
      name: cat,
      value: Math.round(val),
      color: pieColors[cat]
    };
  }).filter(item => item.value > 0);

  // 4. Budget limits vs Spent bar comparison dataset
  const budgetUtilizationData = budgets.map(b => {
    // Read category transactions, aggregate dynamic live spent
    const dynamicSpent = transactions
      .filter(t => t.type === 'expense' && t.category === b.category)
      .reduce((acc, current) => acc + current.amount, 0);

    const actualSpent = dynamicSpent > 0 ? dynamicSpent : b.spentAmount;

    return {
      category: b.category,
      limit: b.limitAmount,
      spent: Math.round(actualSpent),
      percentage: Math.round((actualSpent / b.limitAmount) * 100)
    };
  });

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.03] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white">Financial Analytics</h1>
          <p className="text-xs text-slate-400 tracking-wider mt-1">Aggregated reviews of your budgets, category spending, and assets</p>
        </div>
      </div>

      {/* Primary Analytics Diagnostics & Core Indicators Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core Financial Health circular gauge */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-slate-200">Financial Health</h3>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Based on active credit debt ratio, savings streak, and asset balances.
            </p>
            <div className="pt-2 text-xs font-semibold text-emerald-400">● Good Standing</div>
          </div>
          <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
            {/* SVG circular track */}
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="40" cy="40" r="34" className="stroke-white/[0.06] fill-transparent" strokeWidth="6" />
              <circle 
                cx="40" 
                cy="40" 
                r="34" 
                className="stroke-blue-500 fill-transparent" 
                strokeWidth="6" 
                strokeDasharray="213" 
                strokeDashoffset={213 - (213 * user.financialHealthScore) / 100} 
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-sans font-bold text-sm text-slate-100">{user.financialHealthScore}%</span>
          </div>
        </div>

        {/* Budget Efficiency gauge */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-slate-200">Budget Efficiency</h3>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Assesses proximity to monthly limit ceilings. Minimizing budget gaps boosts total return values.
            </p>
            <div className="pt-2 text-xs font-semibold text-indigo-400">● Savings Tier: Level {user.savingsStreak}</div>
          </div>
          <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="40" cy="40" r="34" className="stroke-white/[0.06] fill-transparent" strokeWidth="6" />
              <circle 
                cx="40" 
                cy="40" 
                r="34" 
                className="stroke-indigo-500 fill-transparent" 
                strokeWidth="6" 
                strokeDasharray="213" 
                strokeDashoffset={213 - (213 * user.budgetEfficiencyScore) / 100} 
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute font-sans font-bold text-sm text-slate-100">{user.budgetEfficiencyScore}%</span>
          </div>
        </div>

        {/* Core Metrics comparison panel */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl flex items-center space-x-4">
          <div className="w-11 h-11 bg-blue-500/10 border border-blue-500/20 rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5.5 h-5.5 text-blue-400" />
          </div>
          <div>
            <div className="text-[10px] font-sans font-bold uppercase text-blue-400">Total Reserves Trend</div>
            <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
              Savings rate rose <strong className="text-white">+8.4%</strong> vs prior month. Active growth matches an upward projection vector.
            </p>
          </div>
        </div>
      </div>

      {/* Charts Grid Block */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-xs font-mono">
        
        {/* Graph 1: Income vs Expenses Timeline Line Graph */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.03] pb-2">
            <h3 className="font-bold text-zinc-300 uppercase tracking-wider text-[11px] flex items-center space-x-2">
              <Activity className="w-4 h-4 text-blue-400" />
              <span>Income vs Expenses History</span>
            </h3>
            <span className="text-[9px] text-blue-400 font-bold">MONTHLY LOG</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalTrajectoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={10} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="income" name="Income" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6', r: 3 }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="expenses" name="Expenses" stroke="#ec4899" strokeWidth={2} dot={{ fill: '#ec4899', r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 2: Net Worth Growth Timeline Area Graph */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.03] pb-2">
            <h3 className="font-bold text-zinc-300 uppercase tracking-wider text-[11px] flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <span>Net Worth Timeline</span>
            </h3>
            <span className="text-zinc-500 text-[9px]">AGGREGATED</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={historicalTrajectoryData}>
                <defs>
                  <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={10} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} domain={['dataMin - 10000', 'dataMax + 5000']} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Area type="monotone" dataKey="netWorth" name="Capital Net Worth" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorNetWorth)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 3: Spending Categories Pie Chart */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.03] pb-2">
            <h3 className="font-bold text-zinc-300 uppercase tracking-wider text-[11px] flex items-center space-x-2">
              <PieIcon className="w-4 h-4 text-pink-400" />
              <span>Spending Categories</span>
            </h3>
            <span className="text-zinc-500 text-[10px]">CURRENT DEBITS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div className="h-44 sm:col-span-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={spendingByCategoryMap}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {spendingByCategoryMap.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(6, 8, 20, 0.9)" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Category breakdown visual legend */}
            <div className="space-y-1 text-[9px] max-h-48 overflow-y-auto pr-1">
              {spendingByCategoryMap.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between py-1 border-b border-white/[0.02]">
                  <div className="flex items-center space-x-1.5 min-w-[70px]">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></div>
                    <span className="truncate text-slate-300">{item.name}</span>
                  </div>
                  <span className="font-bold text-slate-100">${item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Graph 4: Budget Utilization side-by-side Bar Chart */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.03] pb-2">
            <h3 className="font-bold text-zinc-300 uppercase tracking-wider text-[11px] flex items-center space-x-2">
              <BarChart3 className="w-4 h-4 text-blue-400" />
              <span>Budget Limits vs Spent</span>
            </h3>
            <span className="text-[9px] text-slate-400">TARGETS</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetUtilizationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="category" stroke="rgba(255,255,255,0.4)" fontSize={9} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                <Bar dataKey="limit" name="Category Limit" fill="rgba(255,255,255,0.08)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="spent" name="Spent Amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Graph 5: Cash Flow Analytics or Monthly Savings Area comparison */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-md p-5 rounded-xl space-y-4 lg:col-span-2">
          <div className="flex items-center justify-between border-b border-white/[0.03] pb-2">
            <h3 className="font-bold text-zinc-300 uppercase tracking-wider text-[11px] flex items-center space-x-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Monthly Savings Trend</span>
            </h3>
            <span className="text-[9px] text-emerald-400 font-bold">SAVINGS TARGET INDEX</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            <div className="h-56 md:col-span-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={historicalTrajectoryData}>
                  <defs>
                    <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.4)" fontSize={9} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={10} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                  <Area type="monotone" dataKey="savings" name="Retained Liquid Cash" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSavings)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
 
            <div className="p-4 bg-white/5 border border-white/10 backdrop-blur-md rounded-xl space-y-3">
              <h4 className="font-bold text-xs text-slate-100">Savings Analysis</h4>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                Disposable surplus measures are compared. Retexturing current subcategories allocates capital into compounding reserves.
              </p>
              
              <div className="space-y-2 border-t border-white/[0.05] pt-2 text-[10px]">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Liquidity Surplus:</span>
                  <span className="text-emerald-400 font-bold">+${(totalIncome - totalExpense).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Allocation Yield:</span>
                  <span className="text-indigo-400 font-bold">+14.2% APY</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Stability Index:</span>
                  <span className="text-emerald-400 font-bold">Stable Range</span>
                </div>
              </div>
            </div>
 
          </div>
 
        </div>

      </div>
    </div>
  );
}
