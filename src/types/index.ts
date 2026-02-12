export type Category =
  | "Food"
  | "Transportation"
  | "Entertainment"
  | "Shopping"
  | "Bills"
  | "Other";

export const CATEGORIES: Category[] = [
  "Food",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Bills",
  "Other",
];

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  description: string;
  date: string; // ISO date string YYYY-MM-DD
  createdAt: string; // ISO datetime
}

export interface ExpenseFilter {
  search: string;
  category: Category | "All";
  dateFrom: string;
  dateTo: string;
}

export interface MonthlySpending {
  month: string;
  total: number;
}

export interface CategorySpending {
  category: Category;
  total: number;
  percentage: number;
  color: string;
}
