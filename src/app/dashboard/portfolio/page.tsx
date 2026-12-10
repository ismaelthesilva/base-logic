"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";

// ─── Types ────────────────────────────────────────────────────────────────────

type Position = {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  avgCost: number;
  currency: string;
  purchaseDate: string;
  notes?: string | null;
};

const CURRENCIES = ["USD", "BRL", "EUR", "GBP", "AUD", "NZD"];

// ─── Add / Edit Modal ─────────────────────────────────────────────────────────

function PositionModal({
  initial,
  onSave,
  onClose,
}: {
  initial?: Partial<Position>;
  onSave: (data: Omit<Position, "id">) => void;
  onClose: () => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    symbol: initial?.symbol ?? "",
    name: initial?.name ?? "",
    quantity: initial?.quantity != null ? String(initial.quantity) : "",
    avgCost: initial?.avgCost != null ? String(initial.avgCost) : "",
    currency: initial?.currency ?? "USD",
    purchaseDate: initial?.purchaseDate?.slice(0, 10) ?? today,
    notes: initial?.notes ?? "",
  });

  const set =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = parseFloat(form.quantity);
    const avgCost = parseFloat(form.avgCost);
    if (isNaN(quantity) || quantity <= 0) return;
    if (isNaN(avgCost) || avgCost < 0) return;
    onSave({
      symbol: form.symbol.trim().toUpperCase(),
      name: form.name.trim(),
      quantity,
      avgCost,
      currency: form.currency,
      purchaseDate: form.purchaseDate,
      notes: form.notes.trim() || null,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <Card className="bg-zinc-900 border-zinc-700 w-full max-w-md mx-4">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-sm font-medium text-zinc-200">
            {initial?.id ? "Edit Position" : "Add Position"}
          </CardTitle>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-zinc-400">Symbol</Label>
                <Input
                  value={form.symbol}
                  onChange={set("symbol")}
                  placeholder="e.g. AAPL"
                  className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1 uppercase"
                  required
                />
              </div>
              <div>
                <Label className="text-xs text-zinc-400">Name</Label>
                <Input
                  value={form.name}
                  onChange={set("name")}
                  placeholder="e.g. Apple Inc."
                  className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-zinc-400">Quantity</Label>
                <Input
                  type="number"
                  step="0.0001"
                  min="0.0001"
                  value={form.quantity}
                  onChange={set("quantity")}
                  placeholder="e.g. 10"
                  className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
                  required
                />
              </div>
              <div>
                <Label className="text-xs text-zinc-400">
                  Avg Cost / share
                </Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  value={form.avgCost}
                  onChange={set("avgCost")}
                  placeholder="e.g. 150.00"
                  className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-zinc-400">Currency</Label>
                <select
                  value={form.currency}
                  onChange={set("currency")}
                  className="w-full mt-1 bg-zinc-800 border border-zinc-700 text-white text-sm rounded-md px-3 py-2"
                >
                  {CURRENCIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label className="text-xs text-zinc-400">Purchase Date</Label>
                <Input
                  type="date"
                  value={form.purchaseDate}
                  onChange={set("purchaseDate")}
                  className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
                  required
                />
              </div>
            </div>
            <div>
              <Label className="text-xs text-zinc-400">Notes (optional)</Label>
              <Input
                value={form.notes}
                onChange={set("notes")}
                placeholder="e.g. Long-term hold, dollar cost average"
                className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
            >
              Save
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function PortfolioPage() {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editPos, setEditPos] = useState<Position | null>(null);

  const fetchPositions = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const res = await fetch("/api/finance/positions");
      if (!res.ok) {
        const text = await res.text();
        let msg = `API error ${res.status}`;
        try {
          msg = JSON.parse(text)?.error ?? msg;
        } catch {}
        throw new Error(msg);
      }
      const data = await res.json();
      setPositions(Array.isArray(data?.positions) ? data.positions : []);
    } catch (err) {
      console.error("Failed to load positions", err);
      setFetchError(
        err instanceof Error ? err.message : "Failed to load positions"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  const handleAdd = async (data: Omit<Position, "id">) => {
    await fetch("/api/finance/positions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowAdd(false);
    fetchPositions();
  };

  const handleEdit = async (data: Omit<Position, "id">) => {
    if (!editPos) return;
    await fetch(`/api/finance/positions/${editPos.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setEditPos(null);
    fetchPositions();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this position?")) return;
    await fetch(`/api/finance/positions/${id}`, { method: "DELETE" });
    fetchPositions();
  };

  // ─── Summary metrics ────────────────────────────────────────────────────────

  const totalCostBasis = positions.reduce(
    (sum, p) => sum + p.quantity * p.avgCost,
    0
  );

  const bySymbol = positions.reduce<Record<string, number>>((acc, p) => {
    acc[p.symbol] = (acc[p.symbol] ?? 0) + p.quantity;
    return acc;
  }, {});

  const uniqueSymbols = Object.keys(bySymbol).length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Portfolio</h1>
          <p className="text-sm text-zinc-400 mt-1">
            {positions.length} position{positions.length !== 1 ? "s" : ""} ·{" "}
            {uniqueSymbols} symbol{uniqueSymbols !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          onClick={() => setShowAdd(true)}
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Position
        </Button>
      </div>

      {/* Error banner */}
      {fetchError && (
        <div className="rounded-md bg-red-900/30 border border-red-700 px-4 py-3 text-sm text-red-400">
          {fetchError}
        </div>
      )}

      {/* Summary KPIs */}
      {positions.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="py-4">
              <p className="text-xs text-zinc-400 mb-1">Total Cost Basis</p>
              <p className="text-lg font-semibold text-white tabular-nums">
                {formatCurrency(totalCostBasis)}
              </p>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="py-4">
              <p className="text-xs text-zinc-400 mb-1">Positions</p>
              <p className="text-lg font-semibold text-white">
                {positions.length}
              </p>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900 border-zinc-800">
            <CardContent className="py-4">
              <p className="text-xs text-zinc-400 mb-1">Unique Symbols</p>
              <p className="text-lg font-semibold text-white">
                {uniqueSymbols}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Positions table */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Symbol
                  </th>
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Name
                  </th>
                  <th className="text-right px-4 py-3 text-xs text-zinc-400 font-medium">
                    Qty
                  </th>
                  <th className="text-right px-4 py-3 text-xs text-zinc-400 font-medium">
                    Avg Cost
                  </th>
                  <th className="text-right px-4 py-3 text-xs text-zinc-400 font-medium">
                    Cost Basis
                  </th>
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Currency
                  </th>
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Purchased
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <tr
                      key={i}
                      className="border-b border-zinc-800/60 animate-pulse"
                    >
                      {[14, 32, 12, 16, 16, 10, 20, 8].map((w, j) => (
                        <td key={j} className="px-4 py-3">
                          <div
                            className="h-3 rounded bg-zinc-800"
                            style={{ width: `${w * 4}px` }}
                          />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : positions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-8 text-center text-zinc-500"
                    >
                      No positions yet.{" "}
                      <button
                        onClick={() => setShowAdd(true)}
                        className="text-indigo-400 hover:text-indigo-300 underline"
                      >
                        Add your first position
                      </button>
                    </td>
                  </tr>
                ) : (
                  positions.map((pos) => (
                    <tr
                      key={pos.id}
                      className="border-b border-zinc-800/60 hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-indigo-400">
                        {pos.symbol}
                      </td>
                      <td className="px-4 py-3 text-zinc-300 max-w-48 truncate">
                        {pos.name}
                      </td>
                      <td className="px-4 py-3 text-right text-zinc-300 tabular-nums">
                        {pos.quantity.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-right text-zinc-300 tabular-nums">
                        {formatCurrency(
                          pos.avgCost,
                          pos.currency as "USD" | "BRL"
                        )}
                      </td>
                      <td className="px-4 py-3 text-right font-medium text-white tabular-nums">
                        {formatCurrency(
                          pos.quantity * pos.avgCost,
                          pos.currency as "USD" | "BRL"
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge className="text-xs px-2 py-0 bg-zinc-800 text-zinc-300 border-zinc-700">
                          {pos.currency}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-zinc-400 text-xs tabular-nums">
                        {new Date(pos.purchaseDate).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          }
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 justify-end">
                          <button
                            onClick={() => setEditPos(pos)}
                            className="p-1 text-zinc-500 hover:text-zinc-200 transition-colors"
                            title="Edit position"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3.5 w-3.5"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                              />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(pos.id)}
                            className="p-1 text-zinc-500 hover:text-red-400 transition-colors"
                            title="Delete position"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <p className="text-xs text-zinc-600 text-center">
        Portfolio tracks cost basis only. Live prices and unrealized P&amp;L
        require a market data integration.
      </p>

      {/* Modals */}
      {showAdd && (
        <PositionModal onSave={handleAdd} onClose={() => setShowAdd(false)} />
      )}
      {editPos && (
        <PositionModal
          initial={editPos}
          onSave={handleEdit}
          onClose={() => setEditPos(null)}
        />
      )}
    </div>
  );
}
