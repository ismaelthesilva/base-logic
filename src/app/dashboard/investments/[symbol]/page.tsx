"use client";

import React, { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import ProtectedRoute from "@/components/ProtectedRoute";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/format";
import { getScoreLabel, scoreAsset } from "@/lib/investments";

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

type AssetPrice = {
  year: number;
  price?: number | null;
};

type Asset = {
  id: string;
  symbol: string;
  name: string;
  description?: string | null;
  country: "USA" | "BRAZIL";
  type: "STOCK" | "ETF" | "REIT";
  riskLevel?: string | null;
  dividendYield?: number | null;
  currentPrice?: number | null;
  fundamentals: Fundamentals[];
  prices: AssetPrice[];
};

type AssetResponse = {
  asset: Asset;
};

// ─── Chart tooltip ────────────────────────────────────────────────────────────

function DarkTooltip({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
  formatter: (v: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-md px-3 py-2 text-xs text-zinc-200 shadow-lg">
      <p className="font-medium mb-1">{label}</p>
      <p>{formatter(payload[0].value)}</p>
    </div>
  );
}

export default function AssetDetailPage({
  params,
}: {
  params: Promise<{ symbol: string }>;
}) {
  // Next.js 15+: params are a Promise for both server and client components
  const { symbol } = use(params);
  const searchParams = useSearchParams();
  const country = searchParams.get("country") || "USA";

  const [asset, setAsset] = useState<Asset | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(
          `/api/investments/assets/${symbol}?country=${country}`
        );
        const data: AssetResponse = await res.json();
        setAsset(data.asset || null);
      } catch (error) {
        console.error("Failed to load asset", error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [symbol, country]);

  const latest = useMemo(() => {
    if (!asset?.fundamentals?.length) return null;
    return asset.fundamentals[asset.fundamentals.length - 1];
  }, [asset]);

  const qualityScore = useMemo(() => {
    if (!asset || !latest) return null;
    const scored = scoreAsset(asset, latest);
    const label = getScoreLabel(scored.total);
    return { ...scored, ...label };
  }, [asset, latest]);

  const debtToEbitda = qualityScore?.debtToEbitda ?? null;

  const currency = asset?.country === "BRAZIL" ? "BRL" : "USD";

  // ─── Chart data ──────────────────────────────────────────────────────────────

  const roeChartData = useMemo(
    () =>
      (asset?.fundamentals ?? []).map((row) => ({
        year: String(row.year),
        value: row.roe ?? 0,
      })),
    [asset]
  );

  const marginChartData = useMemo(
    () =>
      (asset?.fundamentals ?? []).map((row) => ({
        year: String(row.year),
        value: row.margemLiquida ?? 0,
      })),
    [asset]
  );

  // ─── Dynamic year range label ─────────────────────────────────────────────

  const yearRangeLabel = useMemo(() => {
    const years = asset?.fundamentals ?? [];
    if (years.length === 0) return "Financial History";
    const first = years[0].year;
    const last = years[years.length - 1].year;
    return first === last
      ? `Financial History (${first})`
      : `Financial History (${first}–${last})`;
  }, [asset]);

  // ─── Render ───────────────────────────────────────────────────────────────

  return (
    <ProtectedRoute>
      {/* Dark theme — matches the rest of the dashboard shell */}
      <div className="min-h-screen bg-zinc-950 text-zinc-100">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                {asset?.symbol || symbol}
              </h1>
              <p className="text-zinc-400">{asset?.name}</p>
            </div>
            <Link href="/dashboard/investments">
              <Button
                variant="outline"
                className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
              >
                Back to Investments
              </Button>
            </Link>
          </div>

          {/* Loading skeleton */}
          {loading && (
            <div className="space-y-4 animate-pulse">
              <div className="grid gap-6 md:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-28 rounded-xl bg-zinc-800/60"
                  />
                ))}
              </div>
              <div className="h-48 rounded-xl bg-zinc-800/60" />
              <div className="grid gap-6 md:grid-cols-2">
                <div className="h-56 rounded-xl bg-zinc-800/60" />
                <div className="h-56 rounded-xl bg-zinc-800/60" />
              </div>
            </div>
          )}

          {!loading && !asset && (
            <div className="text-zinc-400">Asset not found.</div>
          )}

          {asset && (
            <>
              {/* KPI cards */}
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="bg-zinc-900 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-zinc-300">Price</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-white">
                      {formatCurrency(asset.currentPrice, currency)}
                    </div>
                    <p className="text-sm text-zinc-400">
                      Dividend Yield: {formatPercent(asset.dividendYield)}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-zinc-300">
                      Latest Fundamentals
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1 text-sm">
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-400">ROE</span>
                      <span>{formatPercent(latest?.roe)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-400">Margin</span>
                      <span>{formatPercent(latest?.margemLiquida)}</span>
                    </div>
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-400">Debt/EBITDA</span>
                      <span>{formatNumber(debtToEbitda)}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-zinc-300">Profile</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-1 text-sm">
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-400">Country</span>
                      <span>{asset.country}</span>
                    </div>
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-400">Type</span>
                      <span>{asset.type}</span>
                    </div>
                    <div className="flex justify-between text-zinc-300">
                      <span className="text-zinc-400">Risk</span>
                      <span>{asset.riskLevel || "—"}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Financial history table — dynamic year range label */}
              <Card className="bg-zinc-900 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-zinc-300">
                    {yearRangeLabel}
                  </CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                  <table className="w-full text-sm text-zinc-300">
                    <thead>
                      <tr className="text-left border-b border-zinc-700">
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Year
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Receita L.
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Lucro L.
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          ROE
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Margem L.
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Dívida L.
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          EBITDA
                        </th>
                        <th className="py-2 pr-4 text-zinc-400 font-medium">
                          Dividendo %
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {asset.fundamentals.map((row) => (
                        <tr
                          key={row.year}
                          className="border-b border-zinc-800/60 last:border-0"
                        >
                          <td className="py-2 pr-4 font-medium text-white">
                            {row.year}
                          </td>
                          <td className="py-2 pr-4">
                            {formatNumber(row.receitaLiquida)}
                          </td>
                          <td className="py-2 pr-4">
                            {formatNumber(row.lucroLiquido)}
                          </td>
                          <td className="py-2 pr-4">
                            {formatPercent(row.roe)}
                          </td>
                          <td className="py-2 pr-4">
                            {formatPercent(row.margemLiquida)}
                          </td>
                          <td className="py-2 pr-4">
                            {formatNumber(row.dividaLiquida)}
                          </td>
                          <td className="py-2 pr-4">
                            {formatNumber(row.ebitda)}
                          </td>
                          <td className="py-2 pr-4">
                            {formatPercent(row.dividendPercentage)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>

              {/* Recharts trend charts */}
              <div className="grid gap-6 md:grid-cols-2">
                <Card className="bg-zinc-900 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-zinc-300">ROE Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {roeChartData.length === 0 ? (
                      <div className="h-40 flex items-center justify-center text-sm text-zinc-500">
                        No ROE data.
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={160}>
                        <BarChart
                          data={roeChartData}
                          margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#3f3f46"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="year"
                            tick={{ fontSize: 11, fill: "#71717a" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fontSize: 11, fill: "#71717a" }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <Tooltip
                            content={
                              <DarkTooltip
                                formatter={(v) => `${v.toFixed(1)}%`}
                              />
                            }
                          />
                          <Bar
                            dataKey="value"
                            radius={[3, 3, 0, 0]}
                            maxBarSize={36}
                          >
                            {roeChartData.map((entry) => (
                              <Cell
                                key={entry.year}
                                fill={
                                  entry.value >= 15 ? "#10b981" : "#6366f1"
                                }
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>

                <Card className="bg-zinc-900 border-zinc-800">
                  <CardHeader>
                    <CardTitle className="text-zinc-300">
                      Net Margin Trend
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {marginChartData.length === 0 ? (
                      <div className="h-40 flex items-center justify-center text-sm text-zinc-500">
                        No margin data.
                      </div>
                    ) : (
                      <ResponsiveContainer width="100%" height={160}>
                        <BarChart
                          data={marginChartData}
                          margin={{ top: 4, right: 4, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#3f3f46"
                            vertical={false}
                          />
                          <XAxis
                            dataKey="year"
                            tick={{ fontSize: 11, fill: "#71717a" }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fontSize: 11, fill: "#71717a" }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v) => `${v}%`}
                          />
                          <Tooltip
                            content={
                              <DarkTooltip
                                formatter={(v) => `${v.toFixed(1)}%`}
                              />
                            }
                          />
                          <Bar
                            dataKey="value"
                            radius={[3, 3, 0, 0]}
                            maxBarSize={36}
                          >
                            {marginChartData.map((entry) => (
                              <Cell
                                key={entry.year}
                                fill={
                                  entry.value >= 10 ? "#10b981" : "#f59e0b"
                                }
                              />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Quality score */}
              <Card className="bg-zinc-900 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-zinc-300">
                    Is it good to buy?
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-400">Quality Score</span>
                    <span
                      className={`font-semibold ${qualityScore?.tone || ""}`}
                    >
                      {qualityScore
                        ? `${qualityScore.total}/4 · ${qualityScore.label}`
                        : "—"}
                    </span>
                  </div>
                  <ul className="space-y-1 text-zinc-400">
                    {qualityScore?.parts.map((part) => (
                      <li
                        key={part.label}
                        className="flex items-center justify-between"
                      >
                        <span>{part.label}</span>
                        <span>{part.pass ? "✅" : "⚠️"}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-zinc-500">
                    This is an educational checklist, not financial advice.
                  </p>
                </CardContent>
              </Card>

              {/* Learning panel */}
              <Card className="bg-zinc-900 border-zinc-800">
                <CardHeader>
                  <CardTitle className="text-zinc-300">
                    Learning Panel
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-zinc-400">
                  <p>
                    Dividend Yield = Annual Dividend per Share ÷ Current Price.
                  </p>
                  <p>Debt / EBITDA = Net Debt ÷ EBITDA.</p>
                  <p>
                    Strong assets tend to have consistent ROE, stable margins,
                    and manageable debt levels.
                  </p>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
