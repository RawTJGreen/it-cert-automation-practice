import { Expense, ExpenseSummary, ExpenseCategory } from '@/types';

export const calculateSummary = (expenses: Expense[]): ExpenseSummary => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // Calculate total spending
  const totalSpending = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Calculate monthly spending
  const monthlyExpenses = expenses.filter(exp => {
    const expDate = new Date(exp.date);
    return expDate.getMonth() === currentMonth && expDate.getFullYear() === currentYear;
  });
  const monthlySpending = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  // Calculate category breakdown
  const categoryBreakdown: Record<ExpenseCategory, number> = {
    Food: 0,
    Transportation: 0,
    Entertainment: 0,
    Shopping: 0,
    Bills: 0,
    Other: 0,
  };

  expenses.forEach(exp => {
    categoryBreakdown[exp.category] += exp.amount;
  });

  // Find top category
  const topCategoryEntry = Object.entries(categoryBreakdown).reduce(
    (max, [category, amount]) => (amount > max.amount ? { category, amount } : max),
    { category: '', amount: 0 }
  );

  const topCategory = topCategoryEntry.amount > 0
    ? {
        category: topCategoryEntry.category as ExpenseCategory,
        amount: topCategoryEntry.amount,
      }
    : null;

  return {
    totalSpending,
    monthlySpending,
    topCategory,
    categoryBreakdown,
  };
};

export const filterExpenses = (
  expenses: Expense[],
  category?: ExpenseCategory | 'All',
  startDate?: string,
  endDate?: string,
  searchQuery?: string
): Expense[] => {
  return expenses.filter(expense => {
    // Category filter
    if (category && category !== 'All' && expense.category !== category) {
      return false;
    }

    // Date range filter
    if (startDate && expense.date < startDate) {
      return false;
    }
    if (endDate && expense.date > endDate) {
      return false;
    }

    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesDescription = expense.description.toLowerCase().includes(query);
      const matchesCategory = expense.category.toLowerCase().includes(query);
      const matchesAmount = expense.amount.toString().includes(query);

      if (!matchesDescription && !matchesCategory && !matchesAmount) {
        return false;
      }
    }

    return true;
  });
};

export const sortExpenses = (expenses: Expense[], sortBy: 'date' | 'amount' = 'date'): Expense[] => {
  return [...expenses].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return b.amount - a.amount;
    }
  });
};
