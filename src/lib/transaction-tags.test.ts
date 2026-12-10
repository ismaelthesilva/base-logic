import { describe, expect, it } from "vitest";
import {
  INCOME_TAGS,
  EXPENSE_TAGS,
  TAG_GROUPS,
  categoryFromTag,
} from "./transaction-tags";

describe("categoryFromTag", () => {
  it("returns Income for each income tag", () => {
    for (const tag of INCOME_TAGS) {
      expect(categoryFromTag(tag)).toBe("Income");
    }
  });

  it("returns Expense for each expense tag", () => {
    for (const tag of EXPENSE_TAGS) {
      expect(categoryFromTag(tag)).toBe("Expense");
    }
  });

  it("returns Expense for an unknown tag", () => {
    expect(categoryFromTag("Unknown")).toBe("Expense");
    expect(categoryFromTag("")).toBe("Expense");
    expect(categoryFromTag("random")).toBe("Expense");
  });

  it("is case-sensitive — lowercase tag is not recognised as Income", () => {
    expect(categoryFromTag("work")).toBe("Expense");
    expect(categoryFromTag("refund")).toBe("Expense");
  });
});

describe("TAG_GROUPS", () => {
  it("Income group matches INCOME_TAGS", () => {
    expect(TAG_GROUPS.Income).toEqual(INCOME_TAGS);
  });

  it("Expense group matches EXPENSE_TAGS", () => {
    expect(TAG_GROUPS.Expense).toEqual(EXPENSE_TAGS);
  });

  it("no tag appears in both groups", () => {
    const incomeSet = new Set(INCOME_TAGS);
    for (const tag of EXPENSE_TAGS) {
      expect(incomeSet.has(tag as never)).toBe(false);
    }
  });
});
