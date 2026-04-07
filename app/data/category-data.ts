import { TrendingUp, Wrench, Lightbulb, AlertCircle, Home, Bitcoin, BookOpen, Briefcase } from "lucide-react";

export const CATEGORIES = {
  Investing: {
    bg: "bg-gradient-to-br from-green-500 to-green-600",
    text: "text-green-600 dark:text-green-400",
    border: "border-green-200 dark:border-green-800",
    light: "bg-green-50 dark:bg-green-900/30",
    icon: TrendingUp,
  },
  Budgeting: {
    bg: "bg-gradient-to-br from-blue-500 to-blue-600",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-200 dark:border-blue-800",
    light: "bg-blue-50 dark:bg-blue-900/30",
    icon: Wrench,
  },
  Savings: {
    bg: "bg-gradient-to-br from-yellow-500 to-yellow-600",
    text: "text-yellow-600 dark:text-yellow-400",
    border: "border-yellow-200 dark:border-yellow-800",
    light: "bg-yellow-50 dark:bg-yellow-900/30",
    icon: Lightbulb,
  },
  Debt: {
    bg: "bg-gradient-to-br from-red-500 to-red-600",
    text: "text-red-600 dark:text-red-400",
    border: "border-red-200 dark:border-red-800",
    light: "bg-red-50 dark:bg-red-900/30",
    icon: AlertCircle,
  },
  "Real Estate": {
    bg: "bg-gradient-to-br from-purple-500 to-purple-600",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-200 dark:border-purple-800",
    light: "bg-purple-50 dark:bg-purple-900/30",
    icon: Home,
  },
  Crypto: {
    bg: "bg-gradient-to-br from-orange-500 to-orange-600",
    text: "text-orange-600 dark:text-orange-400",
    border: "border-orange-200 dark:border-orange-800",
    light: "bg-orange-50 dark:bg-orange-900/30",
    icon: Bitcoin,
  },
  Retirement: {
    bg: "bg-gradient-to-br from-teal-500 to-teal-600",
    text: "text-teal-600 dark:text-teal-400",
    border: "border-teal-200 dark:border-teal-800",
    light: "bg-teal-50 dark:bg-teal-900/30",
    icon: BookOpen,
  },
  "Side Hustle": {
    bg: "bg-gradient-to-br from-pink-500 to-pink-600",
    text: "text-pink-600 dark:text-pink-400",
    border: "border-pink-200 dark:border-pink-800",
    light: "bg-pink-50 dark:bg-pink-900/30",
    icon: Briefcase,
  },
};

export type Category = keyof typeof CATEGORIES;

export function getCategoryStyles(category: Category):(typeof CATEGORIES)[keyof typeof CATEGORIES] {
    return CATEGORIES[category];
}