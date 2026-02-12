"use client";

import { useState } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import FilterBar from "@/components/FilterBar";
import ExpenseList from "@/components/ExpenseList";
import Toast from "@/components/Toast";
import Link from "next/link";
import { exportToCSV, formatCurrency } from "@/lib/utils";

export default function ExpensesPage() {
  const {
    filteredExpenses,
    isLoaded,
    filter,
    setFilter,
    deleteExpense,
  } = useExpenses();
  const [toast, setToast] = useState<string | null>(null);

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  function handleDelete(id: string) {
    deleteExpense(id);
    setToast("Expense deleted successfully");
  }

  function handleExport() {
    if (filteredExpenses.length === 0) {
      setToast("No expenses to export");
      return;
    }
    exportToCSV(filteredExpenses);
    setToast("CSV exported successfully");
  }

  const filteredTotal = filteredExpenses.reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-gray-500 text-sm mt-1">
            {filteredExpenses.length} expense{filteredExpenses.length !== 1 ? "s" : ""}{" "}
            &middot; {formatCurrency(filteredTotal)} total
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition"
          >
            Export CSV
          </button>
          <Link
            href="/expenses/new"
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
          >
            + Add Expense
          </Link>
        </div>
      </div>

      <FilterBar filter={filter} onChange={setFilter} />
      <ExpenseList expenses={filteredExpenses} onDelete={handleDelete} />

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
