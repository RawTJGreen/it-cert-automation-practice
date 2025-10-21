'use client';

import React, { useState, useEffect } from 'react';
import { Expense, ExpenseCategory } from '@/types';
import { storageUtils } from '@/utils/storage';
import { calculateSummary, filterExpenses, sortExpenses } from '@/utils/calculations';
import { exportToCSV } from '@/utils/export';
import { ExpenseForm } from '@/components/expenses/ExpenseForm';
import { ExpenseList } from '@/components/expenses/ExpenseList';
import { ExpenseFilters } from '@/components/expenses/ExpenseFilters';
import { SummaryCards } from '@/components/expenses/SummaryCards';
import { CategoryChart } from '@/components/expenses/CategoryChart';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filteredExpenses, setFilteredExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ExpenseCategory | 'All'>('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  // Load expenses from localStorage on mount
  useEffect(() => {
    const loadedExpenses = storageUtils.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoaded(true);
  }, []);

  // Apply filters whenever expenses or filter criteria change
  useEffect(() => {
    const filtered = filterExpenses(
      expenses,
      categoryFilter,
      startDate,
      endDate,
      searchQuery
    );
    const sorted = sortExpenses(filtered, 'date');
    setFilteredExpenses(sorted);
  }, [expenses, categoryFilter, startDate, endDate, searchQuery]);

  const handleAddExpense = (expense: Expense) => {
    const updatedExpenses = storageUtils.addExpense(expense);
    setExpenses(updatedExpenses);
    setIsAddModalOpen(false);
  };

  const handleEditExpense = (expense: Expense) => {
    const updatedExpenses = storageUtils.updateExpense(expense.id, expense);
    setExpenses(updatedExpenses);
    setIsEditModalOpen(false);
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    const updatedExpenses = storageUtils.deleteExpense(id);
    setExpenses(updatedExpenses);
  };

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setIsEditModalOpen(true);
  };

  const handleExport = () => {
    exportToCSV(filteredExpenses.length > 0 ? filteredExpenses : expenses);
  };

  const summary = calculateSummary(expenses);

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Expense Tracker</h1>
              <p className="text-gray-600 mt-1">Manage your personal finances with ease</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={handleExport}
                disabled={expenses.length === 0}
              >
                <svg
                  className="w-5 h-5 mr-2 inline"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                Export CSV
              </Button>
              <Button onClick={() => setIsAddModalOpen(true)}>
                <svg
                  className="w-5 h-5 mr-2 inline"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Add Expense
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Cards */}
        <SummaryCards summary={summary} />

        {/* Category Chart */}
        <div className="mb-6">
          <CategoryChart categoryBreakdown={summary.categoryBreakdown} />
        </div>

        {/* Filters */}
        <ExpenseFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          category={categoryFilter}
          onCategoryChange={setCategoryFilter}
          startDate={startDate}
          onStartDateChange={setStartDate}
          endDate={endDate}
          onEndDateChange={setEndDate}
        />

        {/* Expenses List */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">
              Expenses
              {filteredExpenses.length !== expenses.length && (
                <span className="text-sm font-normal text-gray-500 ml-2">
                  ({filteredExpenses.length} of {expenses.length})
                </span>
              )}
            </h2>
          </div>
          <ExpenseList
            expenses={filteredExpenses}
            onEdit={handleEditClick}
            onDelete={handleDeleteExpense}
          />
        </Card>
      </main>

      {/* Add Expense Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Expense"
      >
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setIsAddModalOpen(false)}
        />
      </Modal>

      {/* Edit Expense Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingExpense(null);
        }}
        title="Edit Expense"
      >
        {editingExpense && (
          <ExpenseForm
            onSubmit={handleEditExpense}
            onCancel={() => {
              setIsEditModalOpen(false);
              setEditingExpense(null);
            }}
            initialExpense={editingExpense}
            isEditing
          />
        )}
      </Modal>
    </div>
  );
}
