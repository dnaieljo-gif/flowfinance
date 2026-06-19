import { Transaction, Budget, FinancialGoal, FinanceNote, UserProfile, Achievement } from './types';

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Holographic Software Corp Salary',
    amount: 5120,
    type: 'income',
    category: 'Investments',
    date: '2026-06-01',
    isRecurring: true,
    recurringInterval: 'monthly'
  },
  {
    id: 'tx-2',
    title: 'Quantum Biotech Consultation',
    amount: 1450,
    type: 'income',
    category: 'Other',
    date: '2026-06-10',
    isRecurring: false
  },
  {
    id: 'tx-3',
    title: 'Cyberpunk Groceries Marketplace',
    amount: 284,
    type: 'expense',
    category: 'Food',
    date: '2026-06-03',
    isRecurring: true,
    recurringInterval: 'weekly'
  },
  {
    id: 'tx-4',
    title: 'Neo-Tokyo Fusion Dinner',
    amount: 142,
    type: 'expense',
    category: 'Food',
    date: '2026-06-12',
    isRecurring: false
  },
  {
    id: 'tx-5',
    title: 'Orbit Shuttle Commute Card',
    amount: 85,
    type: 'expense',
    category: 'Transport',
    date: '2026-06-02',
    isRecurring: true,
    recurringInterval: 'monthly'
  },
  {
    id: 'tx-6',
    title: 'Quant Fund Dividend Yield',
    amount: 320,
    type: 'income',
    category: 'Investments',
    date: '2026-06-14',
    isRecurring: true,
    recurringInterval: 'monthly'
  },
  {
    id: 'tx-7',
    title: 'Cyberware Premium Apparel',
    amount: 390,
    type: 'expense',
    category: 'Shopping',
    date: '2026-06-05',
    isRecurring: false
  },
  {
    id: 'tx-8',
    title: 'Hypernet Stream Console Subs',
    amount: 29.99,
    type: 'expense',
    category: 'Entertainment',
    date: '2026-06-01',
    isRecurring: true,
    recurringInterval: 'monthly'
  },
  {
    id: 'tx-9',
    title: 'Neuromancer VR Action Arena',
    amount: 120,
    type: 'expense',
    category: 'Entertainment',
    date: '2026-06-08',
    isRecurring: false
  },
  {
    id: 'tx-10',
    title: 'Quantum Neural Link Tuition',
    amount: 450,
    type: 'expense',
    category: 'Education',
    date: '2026-06-04',
    isRecurring: true,
    recurringInterval: 'monthly'
  },
  {
    id: 'tx-11',
    title: 'Fusion Grid Power bill',
    amount: 165.50,
    type: 'expense',
    category: 'Bills',
    date: '2026-06-06',
    isRecurring: true,
    recurringInterval: 'monthly'
  },
  {
    id: 'tx-12',
    title: 'Ether Ledger Micro-stg',
    amount: 150,
    type: 'expense',
    category: 'Investments',
    date: '2026-06-09',
    isRecurring: true,
    recurringInterval: 'weekly'
  }
];

export const INITIAL_BUDGETS: Budget[] = [
  { id: 'b-1', category: 'Food', limitAmount: 600, spentAmount: 426 },
  { id: 'b-2', category: 'Shopping', limitAmount: 500, spentAmount: 390 },
  { id: 'b-3', category: 'Transport', limitAmount: 200, spentAmount: 85 },
  { id: 'b-4', category: 'Entertainment', limitAmount: 300, spentAmount: 149.99 },
  { id: 'b-5', category: 'Education', limitAmount: 500, spentAmount: 450 },
  { id: 'b-6', category: 'Bills', limitAmount: 400, spentAmount: 165.50 },
  { id: 'b-7', category: 'Investments', limitAmount: 1500, spentAmount: 920 },
  { id: 'b-8', category: 'Other', limitAmount: 300, spentAmount: 0 }
];

export const INITIAL_GOALS: FinancialGoal[] = [
  {
    id: 'g-1',
    title: 'Buy Custom Quantum Cybercar',
    targetAmount: 45000,
    currentAmount: 15200,
    deadline: '2027-12-31',
    category: 'Transport',
    notes: 'A sleek, neon-blue aerodynamic hover-capable cruiser. High efficiency and carbon-zero hypermatter engine.',
    aiRecommendation: 'Based on your current monthly average savings of $1,800, you are on track to achieve this goal by October 2027—two months ahead of schedule! Consider deploying $2,000 to Index Quants.'
  },
  {
    id: 'g-2',
    title: 'Off-Grid Cabin Reserve Fund',
    targetAmount: 10000,
    currentAmount: 8500,
    deadline: '2026-09-30',
    category: 'Other',
    notes: 'Secure fund to cover basic subsistence for 12 months in non-networked alpine environments.',
    aiRecommendation: 'With only $1,500 remaining, you can complete this next month if you lock down shopping expenses by $200 and allocate this week\'s biotech salary surplus.'
  },
  {
    id: 'g-3',
    title: 'Metropolis Core Condo Deposit',
    targetAmount: 120000,
    currentAmount: 32000,
    deadline: '2029-06-30',
    category: 'Investments',
    notes: 'Target downpayment for a mid-city glass high-rise with premium solar captures.',
    aiRecommendation: 'To meet this long-term horizon, you require $1,850/month in compounding yield. We suggest moving 40% of standard capital into automated AI-hedged Arbitrage pools.'
  }
];

export const INITIAL_NOTES: FinanceNote[] = [
  {
    id: 'n-1',
    title: 'Metacoin Asset Allocation Strategy',
    content: `<h3><strong>Portfolio Rebalancing Rules for Q3 2026</strong></h3><p>We are maintaining a resilient offensive finance stance with critical allocations as follows:</p><ul><li><strong>60% Blue-Chip Index Funds:</strong> Safe core wealth holding with 7% annual yield capture.</li><li><strong>25% High-Yield Tech Quants:</strong> Liquid automated funds optimized for AI infrastructure shifts.</li><li><strong>15% Speculative Synthetics:</strong> Microcaps, web3 indexes, carbon credits. Set stops strictly at 10% drawdowns.</li></ul><p><em>Check weekly on Sundays to claim staking yields and re-inject.</em></p>`,
    tags: ['Investments', 'Strategy'],
    timestamp: '2026-06-12T14:32:00.000Z',
    isPinned: true
  },
  {
    id: 'n-2',
    title: 'May Reflection: Overcame the Neon Food Leak!',
    content: `<h3><strong>Monthly Spending Reflection</strong></h3><p>Excellent progress on the food category and restaurant logs! I noticed dining out spikes on Thursday nights right before weekly salaries cleared. I replaced 2 restaurants runs with automated smart-fridge meal prepping.</p><p><strong>Savings Yielded:</strong> $180 saved directly! Already rerouted toward Metropolis Core Condo Deposit.</p>`,
    tags: ['Reflection', 'Food'],
    timestamp: '2026-05-31T21:15:00.000Z',
    isPinned: false
  },
  {
    id: 'n-3',
    title: 'Emergency Safeguard Contingency Plan',
    content: `<h3><strong>Emergency Buffer Safeguards</strong></h3><p>Criteria for deploying emergency cash buffer:</p><ol><li>Primary network grid failure causing salary payout delay &gt; 15 days.</li><li>Essential cyberware hardware diagnostic failure needing replacement.</li><li>Unforeseen transport price hyperinflation.</li></ol><p>Do NOT touch the Off-Grid Cabin reserve for standard electronics upgrades or cyber-apparel drops!</p>`,
    tags: ['Safety', 'Budgeting'],
    timestamp: '2026-06-08T09:05:00.000Z',
    isPinned: true
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ac-1',
    title: 'Consistent Savings Streak',
    description: 'Maintained an active savings rate above 20% for 3 consecutive months.',
    unlocked: true,
    unlockedAt: '2026-05-31',
    progress: 100,
    category: 'streak',
    iconName: 'Zap'
  },
  {
    id: 'ac-2',
    title: 'Complete Budgeting Plan',
    description: 'Set custom spend limits for all categories in the Budget module.',
    unlocked: true,
    unlockedAt: '2026-06-01',
    progress: 100,
    category: 'budget',
    iconName: 'ShieldAlert'
  },
  {
    id: 'ac-3',
    title: 'Wealth Accumulator',
    description: 'Reach a comprehensive liquid capital milestone of $100,000.',
    unlocked: false,
    progress: 49,
    category: 'saving',
    iconName: 'Award'
  },
  {
    id: 'ac-4',
    title: 'Strategic Financial Planner',
    description: 'Write, pin, and search through 5 unique personal finance notes.',
    unlocked: false,
    progress: 60,
    category: 'notes',
    iconName: 'Compass'
  }
];

export const DEFAULT_USER: UserProfile = {
  uid: 'user-default-quantum',
  email: 'dnaieljo@gmail.com',
  displayName: 'Daniel Jordan',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
  savingsStreak: 4,
  monthlySavingsGoal: 1500,
  financialHealthScore: 88,
  budgetEfficiencyScore: 92,
  baselineLiquidity: 24500,
  baselineInvestments: 82500
};

export const EMPTY_USER: UserProfile = {
  uid: 'user-new',
  email: '',
  displayName: 'New User',
  photoURL: '',
  savingsStreak: 0,
  monthlySavingsGoal: 1000,
  financialHealthScore: 100,
  budgetEfficiencyScore: 100,
  baselineLiquidity: 0,
  baselineInvestments: 0
};

export const EMPTY_TRANSACTIONS: Transaction[] = [];

export const EMPTY_BUDGETS: Budget[] = [
  { id: 'b-1', category: 'Food', limitAmount: 500, spentAmount: 0 },
  { id: 'b-2', category: 'Shopping', limitAmount: 300, spentAmount: 0 },
  { id: 'b-3', category: 'Transport', limitAmount: 150, spentAmount: 0 },
  { id: 'b-4', category: 'Entertainment', limitAmount: 200, spentAmount: 0 },
  { id: 'b-5', category: 'Education', limitAmount: 400, spentAmount: 0 },
  { id: 'b-6', category: 'Bills', limitAmount: 300, spentAmount: 0 },
  { id: 'b-7', category: 'Investments', limitAmount: 1000, spentAmount: 0 },
  { id: 'b-8', category: 'Other', limitAmount: 200, spentAmount: 0 }
];

export const EMPTY_GOALS: FinancialGoal[] = [];

export const EMPTY_NOTES: FinanceNote[] = [];

