"use client";

import { useExpenses } from "@/hooks/useExpenses";
import SummaryCards from "@/components/SummaryCards";
import Charts from "@/components/Charts";
import ExpenseList from "@/components/ExpenseList";
import Link from "next/link";

export default function Dashboard() {
  const {
    expenses,
    isLoaded,
    totalSpending,
    monthlySpending,
    topCategory,
    deleteExpense,
  } = useExpenses();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  const recentExpenses = expenses.slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">
            Overview of your spending
          </p>
        </div>
        <Link
          href="/expenses/new"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
        >
          + Add Expense
        </Link>
      </div>

      <SummaryCards
        totalSpending={totalSpending}
        monthlySpending={monthlySpending}
        expenseCount={expenses.length}
        topCategory={topCategory}
      />

      <Charts expenses={expenses} />

      {/* Recent Expenses */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900">
            Recent Expenses
          </h2>
          {expenses.length > 5 && (
            <Link
              href="/expenses"
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              View all →
            </Link>
          )}
        </div>
        <ExpenseList expenses={recentExpenses} onDelete={deleteExpense} />
      </div>
    </div>
  );
}
