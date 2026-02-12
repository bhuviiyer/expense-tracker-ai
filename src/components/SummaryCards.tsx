"use client";

import { Category } from "@/types";
import { formatCurrency, CATEGORY_ICONS } from "@/lib/utils";

interface SummaryCardsProps {
  totalSpending: number;
  monthlySpending: number;
  expenseCount: number;
  topCategory: Category | null;
}

export default function SummaryCards({
  totalSpending,
  monthlySpending,
  expenseCount,
  topCategory,
}: SummaryCardsProps) {
  const cards = [
    {
      title: "Total Spending",
      value: formatCurrency(totalSpending),
      icon: "💰",
      color: "bg-gradient-to-br from-indigo-500 to-indigo-600",
    },
    {
      title: "This Month",
      value: formatCurrency(monthlySpending),
      icon: "📅",
      color: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    },
    {
      title: "Total Expenses",
      value: expenseCount.toString(),
      icon: "📋",
      color: "bg-gradient-to-br from-amber-500 to-amber-600",
    },
    {
      title: "Top Category",
      value: topCategory || "N/A",
      icon: topCategory ? CATEGORY_ICONS[topCategory] : "📦",
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.color} rounded-xl p-5 text-white shadow-lg`}
        >
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-white/80">{card.title}</p>
            <span className="text-2xl">{card.icon}</span>
          </div>
          <p className="text-2xl font-bold">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
