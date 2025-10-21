'use client';

import React, { useState } from 'react';
import { Expense, ExpenseCategory } from '@/types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { formatDateInput, generateId } from '@/utils/formatting';

interface ExpenseFormProps {
  onSubmit: (expense: Expense) => void;
  onCancel?: () => void;
  initialExpense?: Expense;
  isEditing?: boolean;
}

const categories: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

export const ExpenseForm: React.FC<ExpenseFormProps> = ({
  onSubmit,
  onCancel,
  initialExpense,
  isEditing = false,
}) => {
  const [formData, setFormData] = useState({
    date: initialExpense?.date ? formatDateInput(initialExpense.date) : formatDateInput(new Date().toISOString()),
    amount: initialExpense?.amount.toString() || '',
    category: initialExpense?.category || 'Food',
    description: initialExpense?.description || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const expense: Expense = {
      id: initialExpense?.id || generateId(),
      date: formData.date,
      amount: parseFloat(formData.amount),
      category: formData.category as ExpenseCategory,
      description: formData.description.trim(),
      createdAt: initialExpense?.createdAt || new Date().toISOString(),
    };

    onSubmit(expense);

    if (!isEditing) {
      // Reset form after adding new expense
      setFormData({
        date: formatDateInput(new Date().toISOString()),
        amount: '',
        category: 'Food',
        description: '',
      });
    }

    setIsSubmitting(false);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          type="date"
          label="Date"
          value={formData.date}
          onChange={e => handleChange('date', e.target.value)}
          error={errors.date}
          max={formatDateInput(new Date().toISOString())}
        />

        <Input
          type="number"
          label="Amount ($)"
          value={formData.amount}
          onChange={e => handleChange('amount', e.target.value)}
          error={errors.amount}
          placeholder="0.00"
          step="0.01"
          min="0"
        />
      </div>

      <Select
        label="Category"
        value={formData.category}
        onChange={e => handleChange('category', e.target.value)}
        options={categories.map(cat => ({ value: cat, label: cat }))}
      />

      <Input
        type="text"
        label="Description"
        value={formData.description}
        onChange={e => handleChange('description', e.target.value)}
        error={errors.description}
        placeholder="Enter expense description"
        maxLength={200}
      />

      <div className="flex gap-3 pt-2">
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitting}
          className="flex-1"
        >
          {isSubmitting ? 'Saving...' : isEditing ? 'Update Expense' : 'Add Expense'}
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};
