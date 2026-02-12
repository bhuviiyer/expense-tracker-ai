"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { v4 as uuidv4 } from "uuid";
import { Expense, ExpenseFilter, Category } from "@/types";
import { loadExpenses, saveExpenses } from "@/lib/storage";

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [filter, setFilter] = useState<ExpenseFilter>({
    search: "",
    category: "All",
    dateFrom: "",
    dateTo: "",
  });

  useEffect(() => {
    setExpenses(loadExpenses());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveExpenses(expenses);
    }
  }, [expenses, isLoaded]);

  const addExpense = useCallback(
    (data: Omit<Expense, "id" | "createdAt">) => {
      const newExpense: Expense = {
        ...data,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      };
      setExpenses((prev) => [newExpense, ...prev]);
    },
    []
  );

  const updateExpense = useCallback(
    (id: string, data: Omit<Expense, "id" | "createdAt">) => {
      setExpenses((prev) =>
        prev.map((e) => (e.id === id ? { ...e, ...data } : e))
      );
    },
    []
  );

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const getExpense = useCallback(
    (id: string): Expense | undefined => {
      return expenses.find((e) => e.id === id);
    },
    [expenses]
  );

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      if (
        filter.search &&
        !e.description.toLowerCase().includes(filter.search.toLowerCase())
      ) {
        return false;
      }
      if (filter.category !== "All" && e.category !== filter.category) {
        return false;
      }
      if (filter.dateFrom && e.date < filter.dateFrom) {
        return false;
      }
      if (filter.dateTo && e.date > filter.dateTo) {
        return false;
      }
      return true;
    });
  }, [expenses, filter]);

  const totalSpending = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const monthlySpending = useMemo(() => {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
      .toISOString()
      .split("T")[0];
    return expenses
      .filter((e) => e.date >= monthStart)
      .reduce((sum, e) => sum + e.amount, 0);
  }, [expenses]);

  const topCategory = useMemo((): Category | null => {
    const totals: Partial<Record<Category, number>> = {};
    for (const e of expenses) {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    }
    const entries = Object.entries(totals);
    if (entries.length === 0) return null;
    return entries.sort(([, a], [, b]) => b - a)[0][0] as Category;
  }, [expenses]);

  return {
    expenses,
    filteredExpenses,
    isLoaded,
    filter,
    setFilter,
    addExpense,
    updateExpense,
    deleteExpense,
    getExpense,
    totalSpending,
    monthlySpending,
    topCategory,
  };
}
