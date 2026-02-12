"use client";

import { useState } from "react";
import Link from "next/link";
import { Expense } from "@/types";
import { formatCurrency, formatDate, CATEGORY_ICONS, CATEGORY_COLORS } from "@/lib/utils";

interface ExpenseItemProps {
  expense: Expense;
  onDelete: (id: string) => void;
}

export default function ExpenseItem({ expense, onDelete }: ExpenseItemProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-sm transition group">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-lg shrink-0"
        style={{ backgroundColor: CATEGORY_COLORS[expense.category] + "20" }}
      >
        {CATEGORY_ICONS[expense.category]}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-medium text-gray-900 truncate">
          {expense.description}
        </p>
        <p className="text-sm text-gray-500">
          {expense.category} &middot; {formatDate(expense.date)}
        </p>
      </div>

      <div className="text-right shrink-0">
        <p className="font-semibold text-gray-900">
          {formatCurrency(expense.amount)}
        </p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <Link
          href={`/expenses/${expense.id}/edit`}
          className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
          title="Edit"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </Link>

        {showConfirm ? (
          <div className="flex items-center gap-1">
            <button
              onClick={() => onDelete(expense.id)}
              className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition"
            >
              Confirm
            </button>
            <button
              onClick={() => setShowConfirm(false)}
              className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowConfirm(true)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
