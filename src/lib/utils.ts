import { Expense, Category, CategorySpending, MonthlySpending } from "@/types";

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: "#ef4444",
  Transportation: "#3b82f6",
  Entertainment: "#8b5cf6",
  Shopping: "#f59e0b",
  Bills: "#10b981",
  Other: "#6b7280",
};

export const CATEGORY_ICONS: Record<Category, string> = {
  Food: "🍔",
  Transportation: "🚗",
  Entertainment: "🎬",
  Shopping: "🛍️",
  Bills: "📄",
  Other: "📦",
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

export function getMonthStart(): string {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split("T")[0];
}

export function getMonthEnd(): string {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth() + 1, 0)
    .toISOString()
    .split("T")[0];
}

export function getCategorySpending(expenses: Expense[]): CategorySpending[] {
  const totals: Partial<Record<Category, number>> = {};
  let grandTotal = 0;

  for (const exp of expenses) {
    totals[exp.category] = (totals[exp.category] || 0) + exp.amount;
    grandTotal += exp.amount;
  }

  return Object.entries(totals)
    .map(([category, total]) => ({
      category: category as Category,
      total: total!,
      percentage: grandTotal > 0 ? (total! / grandTotal) * 100 : 0,
      color: CATEGORY_COLORS[category as Category],
    }))
    .sort((a, b) => b.total - a.total);
}

export function getMonthlySpending(expenses: Expense[]): MonthlySpending[] {
  const monthMap: Record<string, number> = {};

  for (const exp of expenses) {
    const d = new Date(exp.date + "T00:00:00");
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    monthMap[key] = (monthMap[key] || 0) + exp.amount;
  }

  return Object.entries(monthMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, total]) => {
      const [y, m] = month.split("-");
      const date = new Date(Number(y), Number(m) - 1);
      return {
        month: date.toLocaleDateString("en-US", {
          month: "short",
          year: "2-digit",
        }),
        total,
      };
    });
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ["Date", "Category", "Description", "Amount"];
  const rows = expenses.map((e) => [
    e.date,
    e.category,
    `"${e.description.replace(/"/g, '""')}"`,
    e.amount.toFixed(2),
  ]);

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `expenses_${getToday()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
