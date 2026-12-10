-- Migration: assign pre-auth (userId = NULL) transactions to the owner
--
-- All 721 transactions created before auth was introduced had userId = NULL.
-- This one-time migration assigns them to the primary account.
-- Already applied live via Node script on 2026-09-07.
--
-- To apply on a fresh DB (after seeding or restore):
--   UPDATE "FinanceTransaction"
--   SET    "userId" = (SELECT id FROM "User" WHERE email = 'me@ismaelsilva.com')
--   WHERE  "userId" IS NULL;

UPDATE "FinanceTransaction"
SET    "userId" = (SELECT id FROM "User" WHERE email = 'me@ismaelsilva.com' LIMIT 1)
WHERE  "userId" IS NULL;
