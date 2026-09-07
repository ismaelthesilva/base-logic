-- Migration: fix FinanceTransaction.category based on canonical tag mapping
--
-- Background: the original CSV import used "amount >= 0 → Income" as the
-- fallback, so all 721 rows landed in category = 'Income' even for tags
-- like Food, Shop, Tax, etc.
--
-- This migration sets category to 'Income' only for the tags that are
-- semantically income (Work, Refund, Rent, Investment, Transfer).
-- Everything else becomes 'Expense'.
--
-- Safe to re-run: uses explicit CASE so rows already correct stay correct.

UPDATE "FinanceTransaction"
SET "category" = CASE
  WHEN "tag" IN ('Work', 'Refund', 'Rent', 'Investment', 'Transfer') THEN 'Income'
  ELSE 'Expense'
END
WHERE "userId" IS NOT NULL;
