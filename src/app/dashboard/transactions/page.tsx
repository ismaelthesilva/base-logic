"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Papa from "papaparse";
import { Upload, Plus, Trash2, X, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";
import { TAG_GROUPS, categoryFromTag } from "@/lib/transaction-tags";

// ─── Types ────────────────────────────────────────────────────────────────────

type Transaction = {
  id: string;
  date: string;
  category: string;
  tag: string;
  title: string;
  currency: string;
  amount: number;
};

const CURRENCIES = ["USD", "NZD", "BRL", "EUR", "GBP", "AUD"];
const CATEGORIES = ["All", "Income", "Expense"];

// ─── Add / Edit Modal ─────────────────────────────────────────────────────────

function TxModal({
  initial,
  onSave,
  onClose,
}: {
  initial?: Partial<Transaction>;
  onSave: (data: Omit<Transaction, "id">) => void;
  onClose: () => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [form, setForm] = useState({
    date: initial?.date?.slice(0, 10) ?? today,
    category: initial?.category ?? "Expense",
    tag: initial?.tag ?? "",
    title: initial?.title ?? "",
    currency: initial?.currency ?? "USD",
    amount: initial?.amount != null ? String(Math.abs(initial.amount)) : "",
  });

  const set =
    (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  // When the tag changes, auto-derive the category from the canonical mapping
  const handleTagChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const tag = e.target.value;
    setForm((f) => ({ ...f, tag, category: categoryFromTag(tag) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(form.amount);
    if (isNaN(amt)) return;
    onSave({
      date: form.date,
      category: form.category,
      tag: form.tag.trim(),
      title: form.title.trim(),
      currency: form.currency,
      amount: form.category === "Income" ? Math.abs(amt) : -Math.abs(amt),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <Card className="bg-zinc-900 border-zinc-700 w-full max-w-md mx-4">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-sm font-medium text-zinc-200">
            {initial?.id ? "Edit Transaction" : "Add Transaction"}
          </CardTitle>
          <button onClick={onClose} className="text-zinc-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Tag first — it drives the category automatically */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-zinc-400">Tag</Label>
                <select
                  value={form.tag}
                  onChange={handleTagChange}
                  className="w-full mt-1 bg-zinc-800 border border-zinc-700 text-white text-sm rounded-md px-3 py-2"
                  required
                >
                  <option value="" disabled>
                    Pick a tag…
                  </option>
                  {(Object.keys(TAG_GROUPS) as Array<keyof typeof TAG_GROUPS>).map(
                    (group) => (
                      <optgroup key={group} label={group}>
                        {TAG_GROUPS[group].map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </optgroup>
                    )
                  )}
                </select>
              </div>
              <div>
                <Label className="text-xs text-zinc-400">Category</Label>
                {/* Read-only — derived from tag */}
                <div
                  className={`mt-1 rounded-md px-3 py-2 text-sm font-medium border ${
                    form.category === "Income"
                      ? "bg-emerald-900/40 border-emerald-700 text-emerald-400"
                      : "bg-red-900/40 border-red-700 text-red-400"
                  }`}
                >
                  {form.category || "—"}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2">
                <Label className="text-xs text-zinc-400">Description</Label>
                <Input
                  value={form.title}
                  onChange={set("title")}
                  placeholder="e.g. Salary, Rent…"
                  className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-zinc-400">Date</Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={set("date")}
                  className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
                  required
                />
              </div>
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
            </div>
            <div>
              <Label className="text-xs text-zinc-400">Amount</Label>
              <Input
                type="number"
                step="0.01"
                min="0"
                value={form.amount}
                onChange={set("amount")}
                placeholder="0.00"
                className="bg-zinc-800 border-zinc-700 text-white text-sm mt-1"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              Save
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── CSV Import Preview ────────────────────────────────────────────────────────

function CsvImport({ onImported }: { onImported: () => void }) {
  const [rows, setRows] = useState<any[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (!result.data.length) {
          setError("Empty CSV");
          return;
        }
        // Normalize all header keys to lowercase so column casing doesn't matter
        const normalized = (result.data as any[]).map((row) =>
          Object.fromEntries(
            Object.entries(row).map(([k, v]) => [k.toLowerCase().trim(), v])
          )
        );
        setRows(normalized);
      },
    });
  };

  const handleImport = async () => {
    if (!rows.length) return;
    setLoading(true);
    const payload = rows.map((r: any) => ({
      // Support common bank CSV column aliases
      date:
        r.date ??
        r["transaction date"] ??
        r["trans date"] ??
        r["posted date"] ??
        r["value date"],
      category: r.category || undefined,
      tag: r.tag || r.type || "",
      title:
        r.title ||
        r.description ||
        r.memo ||
        r.merchant ||
        r.name ||
        r.narrative ||
        "",
      currency: r.currency || r.ccy || "USD",
      amount: parseFloat(r.amount ?? r.debit ?? r.credit ?? 0) || 0,
    }));
    const res = await fetch("/api/finance/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setLoading(false);
    if (res.ok) {
      const result = await res.json();
      if (result.count === 0) {
        setError(
          `0 rows imported — CSV columns detected: ${Object.keys(
            rows[0] ?? {}
          ).join(", ")}. Expected: date, title/description, amount.`
        );
        return;
      }
      setRows([]);
      if (fileRef.current) fileRef.current.value = "";
      onImported();
    } else {
      setError("Import failed");
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <label className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-md cursor-pointer text-sm text-zinc-300 transition-colors">
          <Upload className="h-4 w-4" />
          Choose CSV
          <input
            ref={fileRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleFile}
          />
        </label>
        {rows.length > 0 && (
          <Button
            onClick={handleImport}
            disabled={loading}
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {loading ? "Importing…" : `Import ${rows.length} rows`}
          </Button>
        )}
      </div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      {rows.length > 0 && (
        <div className="overflow-x-auto rounded-md border border-zinc-700 max-h-40">
          <table className="text-xs w-full">
            <thead>
              <tr className="bg-zinc-800">
                {Object.keys(rows[0]).map((k) => (
                  <th
                    key={k}
                    className="px-2 py-1 text-left text-zinc-400 font-medium"
                  >
                    {k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 5).map((row, i) => (
                <tr key={i} className="border-t border-zinc-800">
                  {Object.values(row).map((v: any, j) => (
                    <td key={j} className="px-2 py-1 text-zinc-300">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
              {rows.length > 5 && (
                <tr>
                  <td
                    colSpan={Object.keys(rows[0]).length}
                    className="px-2 py-1 text-zinc-500 italic"
                  >
                    … {rows.length - 5} more rows
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
      <p className="text-xs text-zinc-500">
        Expected columns:{" "}
        <code className="text-zinc-400">date, amount, title</code> (also
        accepts: description, memo, merchant, debit, credit — column names are
        case-insensitive)
      </p>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [totalTxs, setTotalTxs] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [editTx, setEditTx] = useState<Transaction | null>(null);

  // Filters
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterTag, setFilterTag] = useState("");
  const [filterCurrency, setFilterCurrency] = useState("All");
  const [filterMonth, setFilterMonth] = useState("");
  // Free-text search (client-side on already-fetched data)
  const [search, setSearch] = useState("");

  const fetchTxs = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filterCategory !== "All") params.set("category", filterCategory);
    if (filterTag) params.set("tag", filterTag);
    if (filterCurrency !== "All") params.set("currency", filterCurrency);
    if (filterMonth) params.set("month", filterMonth);
    const res = await fetch(`/api/finance/transactions?${params}`);
    const data = await res.json();
    setTransactions(Array.isArray(data?.items) ? data.items : []);
    setTotalTxs(data?.total ?? 0);
    setLoading(false);
  }, [filterCategory, filterTag, filterCurrency, filterMonth]);

  useEffect(() => {
    fetchTxs();
  }, [fetchTxs]);

  // Client-side text search — runs on the already-fetched window of transactions
  const displayedTxs = React.useMemo(() => {
    if (!search.trim()) return transactions;
    const q = search.trim().toLowerCase();
    return transactions.filter(
      (tx) =>
        tx.title.toLowerCase().includes(q) ||
        (tx.tag && tx.tag.toLowerCase().includes(q))
    );
  }, [transactions, search]);

  const handleAdd = async (data: Omit<Transaction, "id">) => {
    await fetch("/api/finance/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setShowAdd(false);
    fetchTxs();
  };

  const handleEdit = async (data: Omit<Transaction, "id">) => {
    if (!editTx) return;
    await fetch(`/api/finance/transactions/${editTx.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setEditTx(null);
    fetchTxs();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this transaction?")) return;
    await fetch(`/api/finance/transactions/${id}`, { method: "DELETE" });
    fetchTxs();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Transactions</h1>
          <p className="text-sm text-zinc-400 mt-1">{totalTxs} records</p>
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowImport((v) => !v)}
            variant="outline"
            size="sm"
            className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
          >
            <Upload className="h-4 w-4 mr-2" />
            Import CSV
          </Button>
          <Button
            onClick={() => setShowAdd(true)}
            size="sm"
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add
          </Button>
        </div>
      </div>

      {/* CSV Import panel */}
      {showImport && (
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-300">
              Import CSV
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CsvImport
              onImported={() => {
                setShowImport(false);
                fetchTxs();
              }}
            />
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="py-3">
          <div className="flex flex-wrap gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs text-zinc-400">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-zinc-800 border border-zinc-700 text-white text-sm rounded-md px-3 py-1.5 min-w-28"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-zinc-400">Tag</label>
              <Input
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                placeholder="Filter by tag"
                className="bg-zinc-800 border-zinc-700 text-white text-sm py-1.5 h-auto min-w-36"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-zinc-400">Currency</label>
              <select
                value={filterCurrency}
                onChange={(e) => setFilterCurrency(e.target.value)}
                className="bg-zinc-800 border border-zinc-700 text-white text-sm rounded-md px-3 py-1.5 min-w-24"
              >
                <option value="All">All</option>
                {CURRENCIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-zinc-400">Month</label>
              <Input
                type="month"
                value={filterMonth}
                onChange={(e) => setFilterMonth(e.target.value)}
                className="bg-zinc-800 border-zinc-700 text-white text-sm py-1.5 h-auto"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-zinc-400">Search</label>
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Description or tag…"
                className="bg-zinc-800 border-zinc-700 text-white text-sm py-1.5 h-auto min-w-44 placeholder:text-zinc-500"
              />
            </div>
            {(filterCategory !== "All" ||
              filterTag ||
              filterCurrency !== "All" ||
              filterMonth ||
              search) && (
              <div className="flex flex-col gap-1">
                <label className="text-xs text-transparent">Reset</label>
                <Button
                  onClick={() => {
                    setFilterCategory("All");
                    setFilterTag("");
                    setFilterCurrency("All");
                    setFilterMonth("");
                    setSearch("");
                  }}
                  variant="ghost"
                  size="sm"
                  className="text-zinc-400 hover:text-white py-1.5 h-auto"
                >
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Date
                  </th>
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Category
                  </th>
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Tag
                  </th>
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Description
                  </th>
                  <th className="text-left px-4 py-3 text-xs text-zinc-400 font-medium">
                    Currency
                  </th>
                  <th className="text-right px-4 py-3 text-xs text-zinc-400 font-medium">
                    Amount
                  </th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  // Skeleton shimmer rows
                  Array.from({ length: 8 }).map((_, i) => (
                    <tr
                      key={i}
                      className="border-b border-zinc-800/60 animate-pulse"
                    >
                      <td className="px-4 py-3">
                        <div className="h-3 w-20 rounded bg-zinc-800" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-5 w-14 rounded-full bg-zinc-800" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-16 rounded bg-zinc-800" />
                      </td>
                      <td className="px-4 py-3">
                        <div
                          className="h-3 rounded bg-zinc-800"
                          style={{ width: `${60 + (i % 3) * 30}px` }}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-10 rounded bg-zinc-800" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="h-3 w-20 rounded bg-zinc-800 ml-auto" />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1 justify-end">
                          <div className="h-4 w-4 rounded bg-zinc-800" />
                          <div className="h-4 w-4 rounded bg-zinc-800" />
                        </div>
                      </td>
                    </tr>
                  ))
                ) : displayedTxs.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-zinc-500"
                    >
                      {search
                        ? `No transactions match "${search}".`
                        : "No transactions found."}
                    </td>
                  </tr>
                ) : (
                  displayedTxs.map((tx) => (
                    <tr
                      key={tx.id}
                      className="border-b border-zinc-800/60 hover:bg-zinc-800/30 transition-colors"
                    >
                      <td className="px-4 py-3 text-zinc-400 text-xs tabular-nums">
                        {new Date(tx.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          className={`text-xs px-2 py-0 ${
                            tx.category === "Income"
                              ? "bg-emerald-900/50 text-emerald-400 border-emerald-700"
                              : "bg-red-900/50 text-red-400 border-red-700"
                          }`}
                        >
                          {tx.category}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-zinc-400 text-xs">
                        {tx.tag || "—"}
                      </td>
                      <td className="px-4 py-3 text-zinc-200">{tx.title}</td>
                      <td className="px-4 py-3 text-zinc-400 text-xs">
                        {tx.currency}
                      </td>
                      <td
                        className={`px-4 py-3 text-right font-medium tabular-nums ${
                          tx.category === "Income"
                            ? "text-emerald-400"
                            : "text-red-400"
                        }`}
                      >
                        {tx.category === "Income" ? "+" : "-"}
                        {formatCurrency(Math.abs(tx.amount))}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1 justify-end">
                          <button
                            onClick={() => setEditTx(tx)}
                            className="p-1 text-zinc-500 hover:text-zinc-200 transition-colors"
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
                            onClick={() => handleDelete(tx.id)}
                            className="p-1 text-zinc-500 hover:text-red-400 transition-colors"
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

      {/* Modals */}
      {showAdd && (
        <TxModal onSave={handleAdd} onClose={() => setShowAdd(false)} />
      )}
      {editTx && (
        <TxModal
          initial={editTx}
          onSave={handleEdit}
          onClose={() => setEditTx(null)}
        />
      )}
    </div>
  );
}
