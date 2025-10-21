'use client';

import React from 'react';
import { ExpenseSummary } from '@/types';
import { formatCurrency } from '@/utils/formatting';
import { Card } from '@/components/ui/Card';

interface SummaryCardsProps {
  summary: ExpenseSummary;
}

export const SummaryCards: React.FC<SummaryCardsProps> = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {/* Total Spending Card */}
      <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm font-medium mb-1">Total Spending</p>
            <p className="text-3xl font-bold">{formatCurrency(summary.totalSpending)}</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-full p-3">
            <svg
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
        </div>
      </Card>

      {/* Monthly Spending Card */}
      <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm font-medium mb-1">This Month</p>
            <p className="text-3xl font-bold">{formatCurrency(summary.monthlySpending)}</p>
          </div>
          <div className="bg-white bg-opacity-20 rounded-full p-3">
            <svg
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        </div>
      </Card>

      {/* Top Category Card */}
      <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm font-medium mb-1">Top Category</p>
            {summary.topCategory ? (
              <>
                <p className="text-2xl font-bold">{summary.topCategory.category}</p>
                <p className="text-purple-100 text-sm mt-1">
                  {formatCurrency(summary.topCategory.amount)}
                </p>
              </>
            ) : (
              <p className="text-xl font-bold">No data</p>
            )}
          </div>
          <div className="bg-white bg-opacity-20 rounded-full p-3">
            <svg
              className="w-8 h-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
              />
            </svg>
          </div>
        </div>
      </Card>
    </div>
  );
};
