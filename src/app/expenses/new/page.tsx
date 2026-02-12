"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useExpenses } from "@/hooks/useExpenses";
import ExpenseForm from "@/components/ExpenseForm";
import Toast from "@/components/Toast";

export default function NewExpensePage() {
  const router = useRouter();
  const { addExpense } = useExpenses();
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Add Expense</h1>
        <p className="text-gray-500 text-sm mt-1">
          Record a new expense transaction
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <ExpenseForm
          onSubmit={(data) => {
            addExpense(data);
            setToast("Expense added successfully!");
            setTimeout(() => router.push("/expenses"), 1500);
          }}
        />
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
