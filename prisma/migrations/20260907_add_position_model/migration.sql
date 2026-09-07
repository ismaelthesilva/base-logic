-- Migration: add Position model for portfolio tracking

CREATE TABLE "Position" (
  "id"           TEXT         NOT NULL PRIMARY KEY DEFAULT gen_random_uuid()::text,
  "userId"       TEXT         NOT NULL,
  "symbol"       TEXT         NOT NULL,
  "name"         TEXT         NOT NULL,
  "quantity"     DOUBLE PRECISION NOT NULL,
  "avgCost"      DOUBLE PRECISION NOT NULL,
  "currency"     TEXT         NOT NULL DEFAULT 'USD',
  "purchaseDate" TIMESTAMP(3) NOT NULL,
  "notes"        TEXT,
  "createdAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt"    TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "Position_userId_fkey"
    FOREIGN KEY ("userId")
    REFERENCES "User"("id")
    ON DELETE CASCADE
);

CREATE INDEX "Position_userId_idx" ON "Position"("userId");
CREATE INDEX "Position_symbol_idx" ON "Position"("symbol");
