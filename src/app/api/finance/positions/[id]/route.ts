import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuth, unauthorized } from "@/lib/api-auth";

// ─── PATCH /api/finance/positions/[id] ────────────────────────────────────────
// Updates quantity, avgCost, or notes for a position owned by the user.

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await getAuth(req);
  if (!auth) return unauthorized();

  const { id } = await params;

  const existing = await prisma.position.findUnique({ where: { id } });
  if (!existing || existing.userId !== auth.userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  let body: {
    quantity?: number;
    avgCost?: number;
    currency?: string;
    purchaseDate?: string;
    notes?: string;
    name?: string;
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const data: Record<string, unknown> = {};

  if (body.name !== undefined) data.name = body.name.trim();
  if (body.quantity !== undefined) {
    if (typeof body.quantity !== "number" || body.quantity <= 0) {
      return NextResponse.json(
        { error: "quantity must be a positive number" },
        { status: 400 }
      );
    }
    data.quantity = body.quantity;
  }
  if (body.avgCost !== undefined) {
    if (typeof body.avgCost !== "number" || body.avgCost < 0) {
      return NextResponse.json(
        { error: "avgCost must be a non-negative number" },
        { status: 400 }
      );
    }
    data.avgCost = body.avgCost;
  }
  if (body.currency !== undefined) {
    data.currency = body.currency.trim().toUpperCase();
  }
  if (body.purchaseDate !== undefined) {
    const d = new Date(body.purchaseDate);
    if (isNaN(d.getTime())) {
      return NextResponse.json(
        { error: "purchaseDate is not a valid date" },
        { status: 400 }
      );
    }
    data.purchaseDate = d;
  }
  if (body.notes !== undefined) {
    data.notes = body.notes.trim() || null;
  }

  const position = await prisma.position.update({ where: { id }, data });
  return NextResponse.json({ position });
}

// ─── DELETE /api/finance/positions/[id] ───────────────────────────────────────

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await getAuth(req);
  if (!auth) return unauthorized();

  const { id } = await params;

  const existing = await prisma.position.findUnique({ where: { id } });
  if (!existing || existing.userId !== auth.userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  await prisma.position.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
