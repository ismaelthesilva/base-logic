"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { scoreAsset } from "@/lib/investments";

type Fundamentals = {
  year: number;
  receitaLiquida?: number | null;
  lucroLiquido?: number | null;
  roe?: number | null;
  margemLiquida?: number | null;
  dividaLiquida?: number | null;
  ebitda?: number | null;
  dividendPercentage?: number | null;
};

type Asset = {
  id: string;
  symbol: string;
  name: string;
  country: "USA" | "BRAZIL";
  type: "STOCK" | "ETF" | "REIT";
  riskLevel?: string | null;
  dividendYield?: number | null;
  currentPrice?: number | null;
  latestFundamentals?: Fundamentals | null;
};

type AssetResponse = {
  items: Asset[];
  nextCursor: string | null;
};

const countryOptions = [
  { value: "", label: "All countries" },
  { value: "USA", label: "USA" },
  { value: "BRAZIL", label: "Brazil" },
];

const typeOptions = [
  { value: "", label: "All types" },
  { value: "STOCK", label: "Stocks" },
  { value: "ETF", label: "ETFs" },
  { value: "REIT", label: "REITs" },
];

export default function InvestmentsPage() {
  const [items, setItems] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [country, setCountry] = useState("");
  const [type, setType] = useState("");
  const [risk, setRisk] = useState("");
  const [query, setQuery] = useState("");

  const fetchAssets = async (cursor?: string) => {
    const isFirstPage = !cursor;
    if (isFirstPage) setLoading(true);
    else setLoadingMore(true);

    try {
      const params = new URLSearchParams();
      if (country) params.set("country", country);
      if (type) params.set("type", type);
      if (risk) params.set("riskLevel", risk);
      if (query) params.set("q", query);
      params.set("limit", "100");
      if (cursor) params.set("cursor", cursor);

      const res = await fetch(`/api/investments/assets?${params.toString()}`);
      const data: AssetResponse = await res.json();
      const newItems = data.items || [];

      setItems((prev) => (isFirstPage ? newItems : [...prev, ...newItems]));
      setNextCursor(data.nextCursor ?? null);
    } catch (error) {
      console.error("Failed to load assets", error);
      if (isFirstPage) setItems([]);
    } finally {
      if (isFirstPage) setLoading(false);
      else setLoadingMore(false);
    }
  };

  useEffect(() => {
    setNextCursor(null);
    fetchAssets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, type, risk]);

  const filtered = useMemo(() => {
    if (!query) return items;
    const q = query.toLowerCase();
    return items.filter(
      (item) =>
        item.symbol.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q)
    );
  }, [items, query]);

  const riskOptions = [
    { value: "", label: "All risk levels" },
    { value: "Low", label: "Low" },
    { value: "Medium", label: "Medium" },
    { value: "High", label: "High" },
  ];

  return (
    <ProtectedRoute>
      {/* Dark theme — matches the rest of the dashboard shell */}
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Investments</h1>
              <p className="text-zinc-400">
                Filter and explore assets in Brazil and USA.
              </p>
            </div>
            <div className="flex gap-2">
              <Link href="/dashboard/investments/learn">
                <Button
                  variant="outline"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                >
                  Learn
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                >
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </div>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-zinc-300">Filters</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-4">
              <div className="space-y-2">
                <Label htmlFor="country" className="text-zinc-400">
                  Country
                </Label>
                <select
                  id="country"
                  className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-md h-10 px-3"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                >
                  {countryOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type" className="text-zinc-400">
                  Type
                </Label>
                <select
                  id="type"
                  className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-md h-10 px-3"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  {typeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="risk" className="text-zinc-400">
                  Risk
                </Label>
                <select
                  id="risk"
                  className="w-full bg-zinc-800 border border-zinc-700 text-white rounded-md h-10 px-3"
                  value={risk}
                  onChange={(e) => setRisk(e.target.value)}
                >
                  {riskOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="search" className="text-zinc-400">
                  Search
                </Label>
                <Input
                  id="search"
                  placeholder="Symbol or name"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800">
            <CardHeader>
              <CardTitle className="text-zinc-300">Assets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading && (
                <div className="space-y-2 animate-pulse">
                  {/* Table header shimmer */}
                  <div className="flex gap-4 pb-2 border-b border-zinc-800">
                    {[80, 160, 70, 70, 60, 70, 80, 50].map((w, i) => (
                      <div
                        key={i}
                        className="h-3 rounded bg-zinc-800"
                        style={{ width: w }}
                      />
                    ))}
                  </div>
                  {/* Row shimmers */}
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex gap-4 py-3 border-b border-zinc-800/40"
                    >
                      {[80, 160, 70, 70, 60, 70, 80, 50].map((w, j) => (
                        <div
                          key={j}
                          className="h-3 rounded bg-zinc-800"
                          style={{ width: w, opacity: 1 - i * 0.08 }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
              {!loading && filtered.length === 0 && (
                <div className="text-zinc-500">No assets found.</div>
              )}
              {!loading && filtered.length > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-zinc-300">
                    <thead>
                      <tr className="text-left border-b border-zinc-700">
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Symbol
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Name
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Price
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Dividend
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          ROE
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Margin
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Debt/EBITDA
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Score
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((asset) => {
                        const fundamentals = asset.latestFundamentals;
                        const debtToEbitda =
                          fundamentals?.dividaLiquida && fundamentals?.ebitda
                            ? fundamentals.dividaLiquida / fundamentals.ebitda
                            : null;

                        const currency =
                          asset.country === "USA" ? "USD" : "BRL";
                        const score = scoreAsset(
                          asset,
                          asset.latestFundamentals
                        ).total;

                        return (
                          <tr
                            key={asset.id}
                            className="border-b border-zinc-800/60 last:border-0 hover:bg-zinc-800/30 transition-colors"
                          >
                            <td className="py-3 pr-4 font-medium">
                              <Link
                                href={`/dashboard/investments/${asset.symbol}?country=${asset.country}`}
                                className="text-indigo-400 hover:text-indigo-300 hover:underline"
                              >
                                {asset.symbol}
                              </Link>
                            </td>
                            <td className="py-3 pr-4 text-zinc-300">
                              {asset.name}
                            </td>
                            <td className="py-3 pr-4">
                              {formatCurrency(asset.currentPrice, currency)}
                            </td>
                            <td className="py-3 pr-4">
                              {formatPercent(asset.dividendYield)}
                            </td>
                            <td className="py-3 pr-4">
                              {formatPercent(fundamentals?.roe)}
                            </td>
                            <td className="py-3 pr-4">
                              {formatPercent(fundamentals?.margemLiquida)}
                            </td>
                            <td className="py-3 pr-4">
                              {formatNumber(debtToEbitda)}
                            </td>
                            <td className="py-3 pr-4 font-medium">
                              <span
                                className={
                                  score >= 3
                                    ? "text-emerald-400"
                                    : score <= 1
                                      ? "text-red-400"
                                      : "text-amber-400"
                                }
                              >
                                {score}/4
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
              {/* Load More — shows when the API returned a nextCursor */}
              {!loading && nextCursor && (
                <div className="flex justify-center pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => fetchAssets(nextCursor)}
                    disabled={loadingMore}
                    className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                  >
                    {loadingMore ? "Loading…" : "Load more"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  );
}
