import { Expense } from '@/types';
import { formatDate } from './formatting';

export const exportToCSV = (expenses: Expense[]): void => {
  if (expenses.length === 0) {
    alert('No expenses to export');
    return;
  }

  // Create CSV header
  const headers = ['Date', 'Category', 'Amount', 'Description'];
  const csvContent = [
    headers.join(','),
    ...expenses.map(expense =>
      [
        formatDate(expense.date),
        expense.category,
        expense.amount.toFixed(2),
        `"${expense.description.replace(/"/g, '""')}"`, // Escape quotes in description
      ].join(',')
    ),
  ].join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `expenses_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
