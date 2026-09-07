-- Migration: require userId on FinanceTransaction
--
-- Step 1: Delete any orphaned transactions that have no userId.
--         These are pre-auth records that can never be assigned to a user.
--         Adjust or omit this DELETE if you want to re-assign them instead.
DELETE FROM "FinanceTransaction" WHERE "userId" IS NULL;

-- Step 2: Add a NOT NULL constraint on userId.
ALTER TABLE "FinanceTransaction" ALTER COLUMN "userId" SET NOT NULL;

-- Step 3: Change the FK's ON DELETE behaviour from SET NULL to CASCADE
--         so that deleting a User removes their transactions automatically.
ALTER TABLE "FinanceTransaction"
  DROP CONSTRAINT IF EXISTS "FinanceTransaction_userId_fkey";

ALTER TABLE "FinanceTransaction"
  ADD CONSTRAINT "FinanceTransaction_userId_fkey"
  FOREIGN KEY ("userId")
  REFERENCES "User"("id")
  ON DELETE CASCADE;
