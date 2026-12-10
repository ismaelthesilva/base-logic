import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuth, unauthorized } from "@/lib/api-auth";

// Returns monthly income/expense aggregates for the authenticated user.
//
// Strategy: fetch ALL transactions (no date cap) so the chart always
// shows data regardless of how old it is. For large datasets the caller
// can pass ?months=N to limit to the most-recent N calendar months.
// All-time totals are always included.

export async function GET(request: Request) {
  const auth = await getAuth(request);
  if (!auth) return unauthorized();

  const { searchParams } = new URL(request.url);
  // 0 = no limit (return all months); positive = limit to last N months
  const monthsParam = parseInt(searchParams.get("months") || "0");
  const limitMonths = isNaN(monthsParam) || monthsParam < 0 ? 0 : monthsParam;

  const now = new Date();

  try {
    const txs = await prisma.financeTransaction.findMany({
      where: { userId: auth.userId },
      select: { date: true, amount: true, category: true },
      orderBy: { date: "asc" },
    });

    // Group by month
    const map: Record<
      string,
      { month: string; income: number; expense: number }
    > = {};

    let allTimeIncome = 0;
    let allTimeExpense = 0;

    for (const tx of txs) {
      const d = new Date(tx.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
        2,
        "0"
      )}`;
      if (!map[key]) map[key] = { month: key, income: 0, expense: 0 };
      const amt = Math.abs(tx.amount);
      if (tx.category === "Income") {
        map[key].income += amt;
        allTimeIncome += amt;
      } else {
        map[key].expense += amt;
        allTimeExpense += amt;
      }
    }

    // All months sorted; optionally slice to the last N
    let monthly = Object.values(map).sort((a, b) =>
      a.month.localeCompare(b.month)
    );
    if (limitMonths > 0) {
      monthly = monthly.slice(-limitMonths);
    }

    const currentKey = `${now.getFullYear()}-${String(
      now.getMonth() + 1
    ).padStart(2, "0")}`;
    const current = map[currentKey] ?? { income: 0, expense: 0 };

    // Most recent month that has any data
    const lastMonthWithData =
      monthly.length > 0 ? monthly[monthly.length - 1] : null;

    return NextResponse.json({
      monthly,
      currentMonthIncome: current.income,
      currentMonthExpense: current.expense,
      currentMonthNet: current.income - current.expense,
      allTimeIncome,
      allTimeExpense,
      allTimeNet: allTimeIncome - allTimeExpense,
      lastMonthWithData,
    });
  } catch (err) {
    console.error("[finance/transactions/stats GET]", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
