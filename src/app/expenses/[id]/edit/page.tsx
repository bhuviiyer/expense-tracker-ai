"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useExpenses } from "@/hooks/useExpenses";
import ExpenseForm from "@/components/ExpenseForm";
import Toast from "@/components/Toast";
import { Expense } from "@/types";

export default function EditExpensePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { getExpense, updateExpense, isLoaded } = useExpenses();
  const [expense, setExpense] = useState<Expense | undefined>();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (isLoaded) {
      const found = getExpense(id);
      if (!found) {
        router.replace("/expenses");
      } else {
        setExpense(found);
      }
    }
  }, [isLoaded, id, getExpense, router]);

  if (!isLoaded || !expense) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Edit Expense</h1>
        <p className="text-gray-500 text-sm mt-1">
          Update this expense transaction
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <ExpenseForm
          initialData={expense}
          isEditing
          onSubmit={(data) => {
            updateExpense(id, data);
            setToast("Expense updated successfully!");
            setTimeout(() => router.push("/expenses"), 1500);
          }}
        />
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
