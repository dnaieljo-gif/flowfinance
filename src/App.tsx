import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import Sidebar, { ActiveView } from './components/Sidebar';
import DashboardView from './components/DashboardView';
import TransactionsView from './components/TransactionsView';
import AnalyticsView from './components/AnalyticsView';
import BudgetPlannerView from './components/BudgetPlannerView';
import GoalsView from './components/GoalsView';
import NotesView from './components/NotesView';
import AiCoachView from './components/AiCoachView';
import SettingsView from './components/SettingsView';

import { 
  INITIAL_TRANSACTIONS, 
  INITIAL_BUDGETS, 
  INITIAL_GOALS, 
  INITIAL_NOTES, 
  DEFAULT_USER,
  EMPTY_USER,
  EMPTY_TRANSACTIONS,
  EMPTY_BUDGETS,
  EMPTY_GOALS,
  EMPTY_NOTES
} from './initialData';
import { Transaction, Budget, FinancialGoal, FinanceNote, UserProfile } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<ActiveView>('landing');
  
  // Immutability state engines
  const [user, setUser] = useState<UserProfile | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>(EMPTY_TRANSACTIONS);
  const [budgets, setBudgets] = useState<Budget[]>(EMPTY_BUDGETS);
  const [goals, setGoals] = useState<FinancialGoal[]>(EMPTY_GOALS);
  const [notes, setNotes] = useState<FinanceNote[]>(EMPTY_NOTES);

  // Authenticate (Landing Login Simulation with Demo vs Fresh Slates)
  const handleLogin = (mode: 'demo' | 'fresh', customProfile?: Partial<UserProfile>) => {
    if (mode === 'demo') {
      setUser({
        ...DEFAULT_USER,
        displayName: customProfile?.displayName || 'Daniel Jordan',
        email: customProfile?.email || 'dnaieljo@gmail.com',
        photoURL: customProfile?.photoURL || DEFAULT_USER.photoURL,
        baselineLiquidity: customProfile?.baselineLiquidity !== undefined ? customProfile.baselineLiquidity : DEFAULT_USER.baselineLiquidity,
        baselineInvestments: customProfile?.baselineInvestments !== undefined ? customProfile.baselineInvestments : DEFAULT_USER.baselineInvestments,
        monthlySavingsGoal: customProfile?.monthlySavingsGoal !== undefined ? customProfile.monthlySavingsGoal : DEFAULT_USER.monthlySavingsGoal,
      });
      setTransactions(INITIAL_TRANSACTIONS);
      setBudgets(INITIAL_BUDGETS);
      setGoals(INITIAL_GOALS);
      setNotes(INITIAL_NOTES);
    } else {
      setUser({
        ...EMPTY_USER,
        displayName: customProfile?.displayName || 'Guest Analyst',
        email: customProfile?.email || 'guest@flowfinance.org',
        photoURL: customProfile?.photoURL || '',
        baselineLiquidity: customProfile?.baselineLiquidity !== undefined ? customProfile.baselineLiquidity : 0,
        baselineInvestments: customProfile?.baselineInvestments !== undefined ? customProfile.baselineInvestments : 0,
        monthlySavingsGoal: customProfile?.monthlySavingsGoal !== undefined ? customProfile.monthlySavingsGoal : 1000,
      });
      setTransactions(EMPTY_TRANSACTIONS);
      setBudgets(EMPTY_BUDGETS);
      setGoals(EMPTY_GOALS);
      setNotes(EMPTY_NOTES);
    }
    setCurrentView('dashboard');
  };

  // Logout/Disengage
  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
  };

  // Ledger updates: Add Transaction
  const handleAddTransaction = (newTx: Omit<Transaction, 'id' | 'date'> & { date?: string }) => {
    const freshTx: Transaction = {
      ...newTx,
      id: `tx-dynamic-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      date: newTx.date || new Date().toISOString().split('T')[0]
    };
    setTransactions(prev => [freshTx, ...prev]);

    // Side effect: Automatically recalculate spentAmount on related budgets
    setBudgets(prevBudgets => prevBudgets.map(b => {
      if (b.category === newTx.category && newTx.type === 'expense') {
        return {
          ...b,
          spentAmount: b.spentAmount + newTx.amount
        };
      }
      return b;
    }));
  };

  // Remove Transaction
  const handleRemoveTransaction = (id: string) => {
    const matchTx = transactions.find(t => t.id === id);
    setTransactions(prev => prev.filter(t => t.id !== id));

    if (matchTx && matchTx.type === 'expense') {
      setBudgets(prevBudgets => prevBudgets.map(b => {
        if (b.category === matchTx.category) {
          return {
            ...b,
            spentAmount: Math.max(0, b.spentAmount - matchTx.amount)
          };
        }
        return b;
      }));
    }
  };

  // Reconfigure Budget limit
  const handleUpdateBudget = (id: string, limitAmount: number) => {
    setBudgets(prev => prev.map(b => b.id === id ? { ...b, limitAmount } : b));
  };

  // Add capital goal
  const handleAddGoal = (newGoal: Omit<FinancialGoal, 'id' | 'aiRecommendation'>) => {
    const freshGoal: FinancialGoal = {
      ...newGoal,
      id: `goal-dynamic-${Date.now()}`,
      aiRecommendation: ''
    };
    setGoals(prev => [freshGoal, ...prev]);
  };

  // Edit capital goal
  const handleEditGoal = (updatedGoal: FinancialGoal) => {
    setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g));
  };

  // Deploy Seed Capital Funds to Goal
  const handleAddFunds = (id: string, amount: number) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, currentAmount: g.currentAmount + amount } : g));
  };

  // Update AI recommendations details on specific goal
  const handleUpdateGoalAiRec = (id: string, recommendation: string) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, aiRecommendation: recommendation } : g));
  };

  // Add personal finance reflection
  const handleAddNote = (newNote: Omit<FinanceNote, 'id' | 'timestamp'>) => {
    const freshNote: FinanceNote = {
      ...newNote,
      id: `note-dynamic-${Date.now()}`,
      timestamp: new Date().toISOString()
    };
    setNotes(prev => [freshNote, ...prev]);
  };

  // Edit personal finance reflection
  const handleEditNote = (updatedNote: FinanceNote) => {
    setNotes(prev => prev.map(n => n.id === updatedNote.id ? updatedNote : n));
  };

  // Remove note
  const handleRemoveNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  };

  // Star / Pin Notes
  const handleTogglePin = (id: string) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, isPinned: !n.isPinned } : n));
  };

  // Override profile preferences
  const handleUpdateProfile = (updates: Partial<UserProfile>) => {
    if (user) {
      setUser(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  // Simulation restoration reset (Supports demo preset or clinical zero-out)
  const handleResetDatabase = (mode: 'demo' | 'fresh' = 'demo') => {
    if (mode === 'demo') {
      setTransactions(INITIAL_TRANSACTIONS);
      setBudgets(INITIAL_BUDGETS);
      setGoals(INITIAL_GOALS);
      setNotes(INITIAL_NOTES);
      if (user) {
        setUser({
          ...DEFAULT_USER,
          displayName: user.displayName || 'Daniel Jordan',
          email: user.email || 'dnaieljo@gmail.com'
        });
      }
    } else {
      setTransactions(EMPTY_TRANSACTIONS);
      setBudgets(EMPTY_BUDGETS);
      setGoals(EMPTY_GOALS);
      setNotes(EMPTY_NOTES);
      if (user) {
        setUser({
          ...EMPTY_USER,
          displayName: user.displayName || 'Guest Analyst',
          email: user.email || 'guest@flowfinance.org'
        });
      }
    }
  };

  // Dynamic Routing Handler
  const renderCurrentView = () => {
    if (!user) return null;

    switch (currentView) {
      case 'dashboard':
        return (
          <DashboardView 
            transactions={transactions} 
            budgets={budgets} 
            goals={goals} 
            user={user} 
            onAddTransaction={handleAddTransaction}
            onNavigateToView={(view) => setCurrentView(view)}
          />
        );
      case 'transactions':
        return (
          <TransactionsView 
            transactions={transactions} 
            onAddTransaction={handleAddTransaction}
            onRemoveTransaction={handleRemoveTransaction}
          />
        );
      case 'analytics':
        return (
          <AnalyticsView 
            transactions={transactions} 
            budgets={budgets} 
            user={user}
          />
        );
      case 'budget':
        return (
          <BudgetPlannerView 
            budgets={budgets} 
            transactions={transactions}
            onUpdateBudget={handleUpdateBudget}
          />
        );
      case 'goals':
        return (
          <GoalsView 
            goals={goals} 
            onAddGoal={handleAddGoal} 
            onEditGoal={handleEditGoal}
            onAddFunds={handleAddFunds}
            onUpdateGoalAiRec={handleUpdateGoalAiRec}
            onGoBack={() => setCurrentView('dashboard')}
          />
        );
      case 'notes':
        return (
          <NotesView 
            notes={notes} 
            onAddNote={handleAddNote} 
            onEditNote={handleEditNote}
            onRemoveNote={handleRemoveNote}
            onTogglePin={handleTogglePin}
          />
        );
      case 'ai-coach':
        return (
          <AiCoachView 
            transactions={transactions} 
            budgets={budgets} 
            goals={goals}
            streak={user.savingsStreak}
            user={user}
          />
        );
      case 'settings':
        return (
          <SettingsView 
            user={user} 
            onUpdateProfile={handleUpdateProfile} 
            onResetDatabase={handleResetDatabase}
          />
        );
      default:
        return (
          <DashboardView 
            transactions={transactions} 
            budgets={budgets} 
            goals={goals} 
            user={user} 
            onAddTransaction={handleAddTransaction}
            onNavigateToView={(view) => setCurrentView(view)}
          />
        );
    }
  };

  if (currentView === 'landing' || !user) {
    return <LandingPage onEnterApp={(mode, customProfile) => handleLogin(mode, customProfile)} />;
  }

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col md:flex-row relative overflow-x-hidden select-none">
      
      {/* Subtle, formal background radial ambient glow */}
      <div className="absolute top-0 right-0 w-[50%] h-[500px] bg-blue-600/[0.03] rounded-full blur-[160px] pointer-events-none z-0"></div>
      
      {/* Dynamic Collapsible Sidebar navigation */}
      <Sidebar 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        user={user} 
        onLogout={handleLogout} 
      />

      {/* Main Core View Area */}
      <main className="flex-1 px-4 py-6 md:p-8 max-w-7xl mx-auto w-full overflow-hidden z-10 relative">
        {renderCurrentView()}
      </main>

    </div>
  );
}
