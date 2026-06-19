import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Trash2, 
  Calendar, 
  Repeat, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Receipt,
  X,
  CreditCard
} from 'lucide-react';
import { Transaction, SpendingCategory, TransactionType } from '../types';

interface TransactionsViewProps {
  transactions: Transaction[];
  onAddTransaction: (tx: Omit<Transaction, 'id'>) => void;
  onRemoveTransaction: (id: string) => void;
}

export default function TransactionsView({ transactions, onAddTransaction, onRemoveTransaction }: TransactionsViewProps) {
  // Filters & query parameters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');

  // Addition form states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [category, setCategory] = useState<SpendingCategory>('Food');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isRecurring, setIsRecurring] = useState(false);
  const [recurringInterval, setRecurringInterval] = useState<'monthly' | 'weekly' | 'yearly'>('monthly');

  // Submit handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;
    const amountVal = parseFloat(amount);
    if (isNaN(amountVal) || amountVal <= 0) return;

    onAddTransaction({
      title,
      amount: amountVal,
      type,
      category,
      date,
      isRecurring,
      ...(isRecurring ? { recurringInterval } : {})
    });

    // Reset Form
    setTitle('');
    setAmount('');
    setIsRecurring(false);
    setIsFormOpen(false);
  };

  // Filter implementation
  const filteredTransactions = transactions.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          t.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesType = selectedType === 'All' || t.type === selectedType;
    return matchesSearch && matchesCategory && matchesType;
  });

  // Automatically detect recurring schedules
  const recurringLogs = transactions.filter(t => t.isRecurring || t.title.toLowerCase().includes('sub') || t.title.toLowerCase().includes('premium'));

  // Get human-friendly icons for categories
  const getCategoryThemeColors = (cat: SpendingCategory) => {
    switch (cat) {
      case 'Food': return 'bg-orange-500/10 text-orange-400 border-orange-500/25';
      case 'Shopping': return 'bg-pink-500/10 text-pink-400 border-pink-500/25';
      case 'Transport': return 'bg-blue-500/10 text-blue-400 border-blue-500/25';
      case 'Entertainment': return 'bg-purple-500/10 text-purple-400 border-purple-500/25';
      case 'Education': return 'bg-[#aa80ff]/10 text-[#aa80ff] border-[#aa80ff]/25';
      case 'Bills': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/25';
      case 'Investments': return 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25';
      case 'Salary': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25';
      case 'Side Hustle': return 'bg-teal-500/10 text-teal-400 border-teal-500/25';
      case 'Gift': return 'bg-rose-500/10 text-rose-400 border-rose-500/25';
      case 'Refund': return 'bg-sky-500/10 text-sky-400 border-sky-500/25';
      default: return 'bg-zinc-500/10 text-zinc-400 border-zinc-500/25';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-left">
      {/* Header and Add button */}
      <div className="flex items-center justify-between border-b border-white/[0.03] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-sans text-white">Quantum Ledger</h1>
          <p className="text-xs text-slate-400 font-mono uppercase tracking-widest mt-1">Transaction History & Verification</p>
        </div>
        <button
          onClick={() => setIsFormOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-black text-xs font-mono font-bold tracking-wider rounded-xl transition-all hover:scale-[1.03] shadow-[0_0_15px_rgba(6,182,212,0.2)]"
        >
          <Plus className="w-4 h-4 text-black" />
          <span>LOG TRANSACTION</span>
        </button>
      </div>

      {/* Subscription/Recurring Detector Alert widget */}
      {recurringLogs.length > 0 && (
        <div className="p-4 rounded-xl border border-blue-500/20 bg-blue-950/10 flex items-start space-x-3 text-xs leading-relaxed">
          <Repeat className="w-5 h-5 text-cyan-400 flex-shrink-0 animate-spin" style={{ animationDuration: '6s' }} />
          <div className="space-y-1">
            <div className="font-sans text-zinc-300 font-bold uppercase tracking-wider text-[10px]">Recurring Subscriptions & Expenses</div>
            <p className="text-slate-400 font-sans">
              We identified <strong className="text-white">{recurringLogs.length} active recurring subscriptions or bills</strong>. Your total monthly scheduled recurring payments are <strong className="text-cyan-400">${recurringLogs.reduce((acc, current) => acc + current.amount, 0).toFixed(2)}/month</strong>.
            </p>
          </div>
        </div>
      )}

      {/* Query Filters Module */}
      <div className="bg-[#070b1e]/60 border border-white/[0.04] p-5 rounded-2xl space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Text Query Search */}
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search description, tags, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#040614] border border-white/[0.08] rounded-xl pl-11 pr-4 py-3 text-slate-200 placeholder:text-zinc-650 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-xs"
            />
          </div>

          {/* Type Filter */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full bg-[#040614] border border-white/[0.08] rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-xs text-left cursor-pointer"
            >
              <option value="All">All Flow Directions</option>
              <option value="income">Inflows Only (+)</option>
              <option value="expense">Outflows Only (-)</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-[#040614] border border-white/[0.08] rounded-xl px-4 py-3 text-slate-300 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-xs text-left cursor-pointer"
            >
              <option value="All">All Sectors & Inflows</option>
              <optgroup label="Spending Sectors">
                <option value="Food">Food / Groceries</option>
                <option value="Shopping">Shopping / Clothing</option>
                <option value="Transport">Transport / Shuttle</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Education">Education</option>
                <option value="Bills">Bills / Grid</option>
              </optgroup>
              <optgroup label="Inflows / Wealth">
                <option value="Salary">Salary</option>
                <option value="Side Hustle">Side Hustle</option>
                <option value="Gift">Gift</option>
                <option value="Refund">Refund</option>
                <option value="Investments">Investments</option>
              </optgroup>
              <optgroup label="Other">
                <option value="Other">Other Category</option>
              </optgroup>
            </select>
          </div>

        </div>
      </div>

      {/* Transaction List Feed */}
      <div className="bg-[#070b1e]/60 border border-white/[0.04] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#0b0f27] border-b border-white/[0.04] text-zinc-400 font-mono uppercase tracking-wider text-[9px]">
                <th className="p-4">Transaction & Inflow Title</th>
                <th className="p-4">Sector</th>
                <th className="p-4">Date logged</th>
                <th className="p-4">Scheduled recurrence</th>
                <th className="p-4">Value</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.03]">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-zinc-500 font-mono">
                    ⚠️ No financial records matching current query parameters.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-white/[0.01] transition-colors group">
                    {/* Title */}
                    <td className="p-4 font-sans font-medium text-slate-200">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 border ${tx.type === 'income' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}`}>
                          {tx.type === 'income' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                        </div>
                        <span className="truncate max-w-[200px] sm:max-w-xs">{tx.title}</span>
                      </div>
                    </td>

                    {/* Sector Category */}
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] border font-medium ${getCategoryThemeColors(tx.category)}`}>
                        {tx.category}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="p-4 font-mono text-zinc-400">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-3.5 h-3.5 text-zinc-650" />
                        <span>{tx.date}</span>
                      </div>
                    </td>

                    {/* Recurring badge */}
                    <td className="p-4">
                      {tx.isRecurring ? (
                        <div className="inline-flex items-center space-x-1.5 font-mono text-[9px] bg-cyan-700/15 border border-cyan-500/25 text-cyan-400 px-2 py-0.5 rounded-full">
                          <Repeat className="w-2.5 h-2.5 text-cyan-400" />
                          <span className="uppercase">{tx.recurringInterval || 'monthly'}</span>
                        </div>
                      ) : (
                        <span className="text-zinc-600 font-mono">Single Log</span>
                      )}
                    </td>

                    {/* Value */}
                    <td className={`p-4 font-mono font-bold text-sm ${tx.type === 'income' ? 'text-emerald-400' : 'text-slate-100'}`}>
                      {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>

                    {/* Action */}
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => onRemoveTransaction(tx.id)}
                        className="p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-colors opacity-80 md:opacity-0 group-hover:opacity-100"
                        title="Remove records"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Floating Modal Form Overlay for adding Transactions */}
      {isFormOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-[#070b1e] border border-white/[0.08] rounded-2xl w-full max-w-md p-6 relative overflow-hidden text-xs">
            {/* Design header sparkles */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-600"></div>

            <div className="flex justify-between items-center pb-4 border-b border-white/[0.04] mb-4">
              <div className="flex items-center space-x-2">
                <Receipt className="w-4 h-4 text-cyan-400" />
                <h3 className="text-base font-bold text-white font-sans">Verify New Transaction Log</h3>
              </div>
              <button 
                onClick={() => setIsFormOpen(false)} 
                className="p-1 text-zinc-400 hover:text-white hover:bg-white/[0.05] rounded-lg"
              >
                <X className="w-4 text-zinc-350" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Transaction Title / Merchant</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Megastructure Transit Ticket" 
                  className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Amount ($)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    min="0.01"
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="25.00" 
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200 font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Date</label>
                  <input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-200 font-mono"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">Direction</label>
                  <select 
                    value={type} 
                    onChange={(e) => {
                      const selectedVal = e.target.value as TransactionType;
                      setType(selectedVal);
                      if (selectedVal === 'income') {
                        setCategory('Salary');
                      } else {
                        setCategory('Food');
                      }
                    }}
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-slate-200 cursor-pointer"
                  >
                    <option value="expense">Expense Outflow (-)</option>
                    <option value="income">Income Inflow (+)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 font-mono uppercase mb-1.5 text-[9px] tracking-wider">
                    {type === 'income' ? 'Income Category' : 'Spending Sector'}
                  </label>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value as SpendingCategory)}
                    className="w-full bg-[#030512] border border-white/[0.1] rounded-xl px-4 py-3 focus:outline-none focus:ring-1 focus:ring-cyan-400 text-slate-200 cursor-pointer"
                  >
                    {type === 'income' ? (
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
                        <option value="Food">Food / Groceries</option>
                        <option value="Shopping">Shopping / Clothing</option>
                        <option value="Transport">Transport / Shuttle</option>
                        <option value="Entertainment">Entertainment</option>
                        <option value="Education">Education</option>
                        <option value="Bills">Bills / Grid</option>
                        <option value="Investments">Investments Outflow</option>
                        <option value="Other">Other Category</option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              {/* Recurring Switch */}
              <div className="p-3 bg-[#030512] border border-white/[0.04] rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-slate-300">
                    <Repeat className="w-4 h-4 text-cyan-400" />
                    <span className="font-medium">Define recurring protocols?</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={isRecurring}
                    onChange={(e) => setIsRecurring(e.target.checked)}
                    className="w-4 h-4 text-cyan-500 rounded border-white/[0.1] focus:ring-0 bg-[#030512]"
                  />
                </div>

                {isRecurring && (
                  <div className="pt-2 border-t border-white/[0.04]">
                    <label className="block text-zinc-500 font-mono uppercase mb-1 text-[8px] tracking-wider">Recurrence Orbit</label>
                    <select 
                      value={recurringInterval} 
                      onChange={(e) => setRecurringInterval(e.target.value as any)}
                      className="w-full bg-[#05081c] border border-white/[0.08] rounded-lg px-3 py-2 text-slate-200"
                    >
                      <option value="weekly">Weekly Autoclear</option>
                      <option value="monthly">Monthly Autoclear</option>
                      <option value="yearly">Yearly Autoclear</option>
                    </select>
                  </div>
                )}
              </div>

              <button 
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-cyan-400 to-blue-600 text-black font-mono font-bold tracking-wider rounded-xl hover:scale-[1.01] transition-transform shadow-[0_4px_20px_rgba(6,182,212,0.3)] mt-2"
              >
                COMMIT LOG ENTRY
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
