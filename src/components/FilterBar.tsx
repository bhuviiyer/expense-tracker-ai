"use client";

import { ExpenseFilter, CATEGORIES } from "@/types";

interface FilterBarProps {
  filter: ExpenseFilter;
  onChange: (filter: ExpenseFilter) => void;
}

export default function FilterBar({ filter, onChange }: FilterBarProps) {
  function update(partial: Partial<ExpenseFilter>) {
    onChange({ ...filter, ...partial });
  }

  function clearFilters() {
    onChange({ search: "", category: "All", dateFrom: "", dateTo: "" });
  }

  const hasFilters =
    filter.search || filter.category !== "All" || filter.dateFrom || filter.dateTo;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-700">Filters</h3>
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Search */}
        <div>
          <input
            type="text"
            placeholder="Search descriptions..."
            value={filter.search}
            onChange={(e) => update({ search: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          />
        </div>

        {/* Category */}
        <div>
          <select
            value={filter.category}
            onChange={(e) => update({ category: e.target.value as ExpenseFilter["category"] })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none bg-white"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        {/* Date From */}
        <div>
          <input
            type="date"
            value={filter.dateFrom}
            onChange={(e) => update({ dateFrom: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            placeholder="From date"
          />
        </div>

        {/* Date To */}
        <div>
          <input
            type="date"
            value={filter.dateTo}
            onChange={(e) => update({ dateTo: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            placeholder="To date"
          />
        </div>
      </div>
    </div>
  );
}
