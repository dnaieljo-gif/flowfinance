export type TransactionType = 'income' | 'expense';

export type SpendingCategory =
  | 'Food'
  | 'Shopping'
  | 'Transport'
  | 'Entertainment'
  | 'Education'
  | 'Bills'
  | 'Investments'
  | 'Salary'
  | 'Side Hustle'
  | 'Gift'
  | 'Refund'
  | 'Other';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: SpendingCategory;
  date: string; // ISO date format YYYY-MM-DD
  isRecurring: boolean;
  recurringInterval?: 'monthly' | 'weekly' | 'yearly';
}

export interface Budget {
  id: string;
  category: SpendingCategory;
  limitAmount: number;
  spentAmount: number;
}

export interface FinancialGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string; // YYYY-MM-DD
  category: SpendingCategory;
  notes?: string;
  aiRecommendation?: string;
}

export interface FinanceNote {
  id: string;
  title: string;
  content: string; // HTML or Markdown rich text
  tags: string[];
  timestamp: string; // ISO format
  isPinned: boolean;
  dueDate?: string; // Optional due date YYYY-MM-DD
}

export interface ForecastResult {
  month: string;
  predictedBalance: number;
  predictedSavings: number;
  growthScenarioHigh: number;
  growthScenarioLow: number;
  potentialOverspend: boolean;
  overspendRiskScore: number; // 0-100
  aiInsight: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0 to 100
  category: 'saving' | 'budget' | 'streak' | 'notes';
  iconName: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  savingsStreak: number;
  monthlySavingsGoal: number;
  financialHealthScore: number; // 1-100
  budgetEfficiencyScore: number; // 1-100
  baselineLiquidity: number;
  baselineInvestments: number;
}
