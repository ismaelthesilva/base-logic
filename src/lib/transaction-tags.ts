/**
 * Canonical tag → category mapping for finance transactions.
 *
 * Rules:
 *  - A tag in INCOME_TAGS maps to category "Income"
 *  - Everything else maps to "Expense"
 *
 * Used by:
 *  - The transactions form (tag <select> shows grouped options, picking a tag
 *    auto-sets the category)
 *  - The CSV / bulk import API (derives category when not supplied)
 *  - The one-time data migration SQL (fixes existing rows)
 */

export const INCOME_TAGS = [
  "Work",
  "Refund",
  "Rent",
  "Investment",
  "Transfer",
] as const;

export const EXPENSE_TAGS = [
  "Food",
  "Shop",
  "Sport",
  "Tax",
  "Internet",
  "House",
  "Car",
  "Health",
  "Fuel",
  "Fun",
  "Garage",
  "Utilities",
  "Education",
  "Donation",
  "Fee",
  "Geral",
  "Other",
] as const;

export type IncomeTag = (typeof INCOME_TAGS)[number];
export type ExpenseTag = (typeof EXPENSE_TAGS)[number];
export type KnownTag = IncomeTag | ExpenseTag;

/** All tags, grouped for <select optgroup> rendering */
export const TAG_GROUPS = {
  Income: INCOME_TAGS,
  Expense: EXPENSE_TAGS,
} as const;

/** Set for O(1) look-up */
const INCOME_SET = new Set<string>(INCOME_TAGS);

/**
 * Derive the category from a tag name.
 * Falls back to "Expense" for any unknown tag.
 */
export function categoryFromTag(tag: string): "Income" | "Expense" {
  return INCOME_SET.has(tag) ? "Income" : "Expense";
}
