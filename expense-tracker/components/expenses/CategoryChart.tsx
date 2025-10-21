'use client';

import React from 'react';
import { ExpenseCategory } from '@/types';
import { formatCurrency } from '@/utils/formatting';
import { Card } from '@/components/ui/Card';

interface CategoryChartProps {
  categoryBreakdown: Record<ExpenseCategory, number>;
}

const categoryColors: Record<ExpenseCategory, string> = {
  Food: 'bg-green-500',
  Transportation: 'bg-blue-500',
  Entertainment: 'bg-purple-500',
  Shopping: 'bg-pink-500',
  Bills: 'bg-yellow-500',
  Other: 'bg-gray-500',
};

export const CategoryChart: React.FC<CategoryChartProps> = ({ categoryBreakdown }) => {
  const total = Object.values(categoryBreakdown).reduce((sum, amount) => sum + amount, 0);

  const sortedCategories = Object.entries(categoryBreakdown)
    .filter(([, amount]) => amount > 0)
    .sort(([, a], [, b]) => b - a) as [ExpenseCategory, number][];

  if (total === 0) {
    return (
      <Card title="Spending by Category">
        <p className="text-gray-500 text-center py-8">
          No expenses yet. Add some expenses to see the breakdown.
        </p>
      </Card>
    );
  }

  return (
    <Card title="Spending by Category">
      <div className="space-y-4">
        {sortedCategories.map(([category, amount]) => {
          const percentage = (amount / total) * 100;

          return (
            <div key={category}>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">{category}</span>
                <span className="text-sm font-semibold text-gray-900">
                  {formatCurrency(amount)} ({percentage.toFixed(1)}%)
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className={`h-3 rounded-full ${categoryColors[category]} transition-all duration-500`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
