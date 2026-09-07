import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuth, unauthorized } from "@/lib/api-auth";

// ─── GET /api/finance/positions ────────────────────────────────────────────────

export async function GET(req: NextRequest) {
  const auth = await getAuth(req);
  if (!auth) return unauthorized();

  try {
    const positions = await prisma.position.findMany({
      where: { userId: auth.userId },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json({ positions });
  } catch (err) {
    console.error("[positions GET]", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// ─── POST /api/finance/positions ───────────────────────────────────────────────

export async function POST(req: NextRequest) {
  const auth = await getAuth(req);
  if (!auth) return unauthorized();

  let body: {
    symbol?: string;
    name?: string;
    quantity?: number;
    avgCost?: number;
    currency?: string;
    purchaseDate?: string;
    notes?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { symbol, name, quantity, avgCost, purchaseDate } = body;

  if (!symbol?.trim())
    return NextResponse.json({ error: "symbol is required" }, { status: 400 });
  if (!name?.trim())
    return NextResponse.json({ error: "name is required" }, { status: 400 });
  if (typeof quantity !== "number" || quantity <= 0)
    return NextResponse.json(
      { error: "quantity must be a positive number" },
      { status: 400 }
    );
  if (typeof avgCost !== "number" || avgCost < 0)
    return NextResponse.json(
      { error: "avgCost must be a non-negative number" },
      { status: 400 }
    );
  if (!purchaseDate)
    return NextResponse.json(
      { error: "purchaseDate is required" },
      { status: 400 }
    );

  const parsedDate = new Date(purchaseDate);
  if (isNaN(parsedDate.getTime()))
    return NextResponse.json(
      { error: "purchaseDate is not a valid date" },
      { status: 400 }
    );

  try {
    const position = await prisma.position.create({
      data: {
        userId: auth.userId,
        symbol: symbol.trim().toUpperCase(),
        name: name.trim(),
        quantity,
        avgCost,
        currency: (body.currency ?? "USD").trim().toUpperCase(),
        purchaseDate: parsedDate,
        notes: body.notes?.trim() || null,
      },
    });
    return NextResponse.json({ position }, { status: 201 });
  } catch (err) {
    console.error("[positions POST]", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
