export type ExpenseCategory =
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other';

export interface Expense {
  id: string;
  date: string; // ISO date string
  amount: number;
  category: ExpenseCategory;
  description: string;
  createdAt: string; // ISO date string
}

export interface ExpenseSummary {
  totalSpending: number;
  monthlySpending: number;
  topCategory: {
    category: ExpenseCategory;
    amount: number;
  } | null;
  categoryBreakdown: Record<ExpenseCategory, number>;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface ExpenseFilters {
  category?: ExpenseCategory | 'All';
  dateRange?: DateRange;
  searchQuery?: string;
}
