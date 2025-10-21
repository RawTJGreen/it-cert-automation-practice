'use client';

import React from 'react';
import { ExpenseCategory } from '@/types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { formatDateInput } from '@/utils/formatting';

interface ExpenseFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  category: ExpenseCategory | 'All';
  onCategoryChange: (category: ExpenseCategory | 'All') => void;
  startDate: string;
  onStartDateChange: (date: string) => void;
  endDate: string;
  onEndDateChange: (date: string) => void;
}

const categories: (ExpenseCategory | 'All')[] = [
  'All',
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

export const ExpenseFilters: React.FC<ExpenseFiltersProps> = ({
  searchQuery,
  onSearchChange,
  category,
  onCategoryChange,
  startDate,
  onStartDateChange,
  endDate,
  onEndDateChange,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Filters</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Input
          type="text"
          placeholder="Search expenses..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
        />

        <Select
          value={category}
          onChange={e => onCategoryChange(e.target.value as ExpenseCategory | 'All')}
          options={categories.map(cat => ({ value: cat, label: cat }))}
        />

        <Input
          type="date"
          placeholder="Start date"
          value={startDate}
          onChange={e => onStartDateChange(e.target.value)}
          max={formatDateInput(new Date().toISOString())}
        />

        <Input
          type="date"
          placeholder="End date"
          value={endDate}
          onChange={e => onEndDateChange(e.target.value)}
          max={formatDateInput(new Date().toISOString())}
          min={startDate}
        />
      </div>
    </div>
  );
};
