import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAuth, unauthorized } from "@/lib/api-auth";

// ─── PATCH /api/finance/positions/[id] ────────────────────────────────────────

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await getAuth(req);
  if (!auth) return unauthorized();

  let id: string;
  try {
    ({ id } = await params);
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  let existing;
  try {
    existing = await prisma.position.findUnique({ where: { id } });
  } catch (err) {
    console.error("[positions PATCH] findUnique", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }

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
    if (typeof body.quantity !== "number" || body.quantity <= 0)
      return NextResponse.json(
        { error: "quantity must be a positive number" },
        { status: 400 }
      );
    data.quantity = body.quantity;
  }
  if (body.avgCost !== undefined) {
    if (typeof body.avgCost !== "number" || body.avgCost < 0)
      return NextResponse.json(
        { error: "avgCost must be a non-negative number" },
        { status: 400 }
      );
    data.avgCost = body.avgCost;
  }
  if (body.currency !== undefined)
    data.currency = body.currency.trim().toUpperCase();
  if (body.purchaseDate !== undefined) {
    const d = new Date(body.purchaseDate);
    if (isNaN(d.getTime()))
      return NextResponse.json(
        { error: "purchaseDate is not a valid date" },
        { status: 400 }
      );
    data.purchaseDate = d;
  }
  if (body.notes !== undefined) data.notes = body.notes.trim() || null;

  try {
    const position = await prisma.position.update({ where: { id }, data });
    return NextResponse.json({ position });
  } catch (err) {
    console.error("[positions PATCH] update", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// ─── DELETE /api/finance/positions/[id] ───────────────────────────────────────

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await getAuth(req);
  if (!auth) return unauthorized();

  let id: string;
  try {
    ({ id } = await params);
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  let existing;
  try {
    existing = await prisma.position.findUnique({ where: { id } });
  } catch (err) {
    console.error("[positions DELETE] findUnique", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }

  if (!existing || existing.userId !== auth.userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    await prisma.position.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[positions DELETE] delete", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
