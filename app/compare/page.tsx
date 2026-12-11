"use client";

// Compare HEART Scores (core accounts only — enforced in middleware).
// Data: MasterSheet_WithPredictive via /api/country-timeseries, 2019–2030.
// Every figure on this page is labelled with its year; 2026+ is a model forecast.

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import AppNav from "@/components/AppNav";
import {
  CartesianGrid, Legend, Line, LineChart, PolarAngleAxis, PolarGrid, PolarRadiusAxis,
  Radar, RadarChart, ReferenceArea, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import type { CountryResponse, CountryYearRow } from "@/app/api/country-timeseries/route";

type ListItem = { country: string; iso: string };
type Series = { country: string; iso: string; rows: CountryYearRow[] };
type View = "year" | "trend";

const COLOR_A = "#0089F7";
const COLOR_B = "#0F2F63";
const FIRST_FORECAST_YEAR = 2026;

const FLAGS: Record<string, string> = {
  ar: "🇦🇷", au: "🇦🇺", br: "🇧🇷", ca: "🇨🇦", cn: "🇨🇳", fr: "🇫🇷", de: "🇩🇪", in: "🇮🇳",
  id: "🇮🇩", it: "🇮🇹", jp: "🇯🇵", mx: "🇲🇽", nl: "🇳🇱", ru: "🇷🇺", sa: "🇸🇦", za: "🇿🇦",
  kr: "🇰🇷", es: "🇪🇸", ch: "🇨🇭", tr: "🇹🇷", gb: "🇬🇧", us: "🇺🇸",
};

const usd = (v: number) => {
  const a = Math.abs(v);
  const s = v < 0 ? "-" : "";
  if (a >= 1e12) return `${s}$${(a / 1e12).toFixed(2)}T`;
  if (a >= 1e9) return `${s}$${(a / 1e9).toFixed(1)}B`;
  if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(1)}M`;
  return `${s}$${Math.round(a).toLocaleString()}`;
};
const pct = (v: number) => `${v.toFixed(1)}%`;
const num = (v: number) => (Math.abs(v) >= 1e9 ? `${(v / 1e9).toFixed(2)}B` : Math.abs(v) >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v.toLocaleString());
const dec3 = (v: number) => v.toFixed(3);

type Metric = { label: string; get: (r: CountryYearRow) => number; fmt: (v: number) => string; higherIsBetter: boolean | null };

const METRICS: { group: string; items: Metric[] }[] = [
  {
    group: "HEART",
    items: [
      { label: "Heart Value (HV · Resilience)", get: (r) => r.heartValue, fmt: dec3, higherIsBetter: true },
      { label: "Heart Affordability Value (HAV)", get: (r) => r.heartAffordabilityValue, fmt: usd, higherIsBetter: true },
    ],
  },
  {
    group: "Economy",
    items: [
      { label: "GDP", get: (r) => r.gdp, fmt: usd, higherIsBetter: true },
      { label: "GDP growth", get: (r) => r.gdpGrowthRate, fmt: pct, higherIsBetter: true },
      { label: "Share of global GDP", get: (r) => r.globalGdpPct, fmt: pct, higherIsBetter: true },
      { label: "Population", get: (r) => r.population, fmt: num, higherIsBetter: null },
      { label: "Per capita income", get: (r) => r.pci, fmt: usd, higherIsBetter: true },
      { label: "Adjusted PCI", get: (r) => r.adjustedPci, fmt: usd, higherIsBetter: true },
      { label: "Inflation", get: (r) => r.inflation, fmt: pct, higherIsBetter: false },
    ],
  },
  {
    group: "Debt & trade",
    items: [
      { label: "Debt to GDP", get: (r) => r.debtToGdp, fmt: pct, higherIsBetter: false },
      { label: "Interest payment to GDP", get: (r) => r.interestToGdp, fmt: pct, higherIsBetter: false },
      { label: "Trade balance", get: (r) => r.tradeBalance, fmt: usd, higherIsBetter: true },
      { label: "Trade balance to GDP", get: (r) => r.tradeBalanceToGdp, fmt: pct, higherIsBetter: true },
    ],
  },
  {
    group: "Social",
    items: [
      { label: "HDI", get: (r) => r.hdi, fmt: dec3, higherIsBetter: true },
      { label: "GINI", get: (r) => r.gini, fmt: dec3, higherIsBetter: false },
      { label: "Adjusted HDI", get: (r) => r.adjustedHdi, fmt: dec3, higherIsBetter: true },
    ],
  },
];

// ── Small pieces ──────────────────────────────────────────────────────────────

function YearBadge({ year, light = false }: { year: number; light?: boolean }) {
  const forecast = year >= FIRST_FORECAST_YEAR;
  const base = "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide";
  if (forecast) return <span className={`${base} ${light ? "bg-amber-300/25 text-amber-100" : "bg-amber-100 text-amber-800"}`}>{year} · Forecast</span>;
  return <span className={`${base} ${light ? "bg-white/15 text-white" : "bg-emerald-100 text-emerald-800"}`}>{year} · Actual</span>;
}

function CountrySelect({ label, value, onChange, list, exclude }: {
  label: string; value: string; onChange: (v: string) => void; list: ListItem[]; exclude: string;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-800 bg-white shadow-sm focus:ring-2 focus:ring-brand-400 focus:outline-none"
      >
        {list.map((c) => (
          <option key={c.country} value={c.country} disabled={c.country === exclude}>
            {(FLAGS[c.iso] || "") + " " + c.country}
          </option>
        ))}
      </select>
    </label>
  );
}

function ScoreCard({ s, row, color }: { s: Series; row: CountryYearRow; color: string }) {
  return (
    <div className="rounded-2xl shadow-lg p-6 text-white" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{FLAGS[s.iso] || ""} {s.country}</h3>
        <YearBadge year={row.year} light />
      </div>
      <p className="mt-3 text-xs uppercase tracking-[0.18em] opacity-80">HEART Score {row.year}</p>
      <p className="text-5xl md:text-6xl font-black leading-none mt-1">{row.heartScore}</p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="rounded-xl bg-white/10 py-2"><p className="text-[10px] uppercase opacity-75">HV</p><p className="font-bold">{row.heartValue.toFixed(3)}</p></div>
        <div className="rounded-xl bg-white/10 py-2"><p className="text-[10px] uppercase opacity-75">HAR</p><p className="font-bold">{row.affordabilityRanking}</p></div>
        <div className="rounded-xl bg-white/10 py-2"><p className="text-[10px] uppercase opacity-75">HAV</p><p className="font-bold">{usd(row.heartAffordabilityValue)}</p></div>
      </div>
    </div>
  );
}

function Panel({ title, sub, children }: { title: string; sub?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        {sub}
      </div>
      {children}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ComparePage() {
  const [list, setList] = useState<ListItem[]>([]);
  const [a, setA] = useState("USA");
  const [b, setB] = useState("India");
  const [year, setYear] = useState(2025);
  const [view, setView] = useState<View>("year");
  const [series, setSeries] = useState<Record<string, Series>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/country-timeseries")
      .then((r) => r.json())
      .then((d: ListItem[]) => setList(d))
      .catch(() => setError("Could not load the country list."));
  }, []);

  const requested = useRef<Set<string>>(new Set());
  const load = useCallback(async (country: string) => {
    if (!country || requested.current.has(country)) return;
    requested.current.add(country);
    const r = await fetch(`/api/country-timeseries?country=${encodeURIComponent(country)}`);
    if (!r.ok) { requested.current.delete(country); setError("Could not load country data."); return; }
    const d: CountryResponse = await r.json();
    if (d.access !== "core") { setError("Comparison is available on core accounts only."); return; }
    setSeries((prev) => ({ ...prev, [country]: { country: d.country, iso: d.iso, rows: d.rows } }));
  }, []);

  useEffect(() => { load(a); load(b); }, [a, b, load]);

  const sa = series[a];
  const sb = series[b];
  const years = useMemo(() => (sa ? sa.rows.map((r) => r.year) : []), [sa]);
  const ra = sa?.rows.find((r) => r.year === year);
  const rb = sb?.rows.find((r) => r.year === year);
  const ready = Boolean(sa && sb && ra && rb);

  const trend = useMemo(() => {
    if (!sa || !sb) return [];
    return sa.rows.map((r) => {
      const o = sb.rows.find((x) => x.year === r.year);
      return { year: String(r.year), [`${a} HV`]: r.heartValue, [`${b} HV`]: o?.heartValue, [`${a} HAV`]: r.heartAffordabilityValue, [`${b} HAV`]: o?.heartAffordabilityValue };
    });
  }, [sa, sb, a, b]);

  const radar = useMemo(() => {
    if (!ra || !rb) return [];
    const pts: [string, (r: CountryYearRow) => number][] = [
      ["Housing", (r) => r.housing * 100],
      ["Health", (r) => r.health * 100],
      ["Energy", (r) => r.energy * 100],
      ["Education", (r) => r.education * 100],
      ["Global GDP share", (r) => r.globalGdpPct],
      ["Interest / GDP", (r) => r.interestToGdp],
      ["Trade / GDP", (r) => r.tradeBalanceToGdp],
    ];
    return pts.map(([metric, f]) => ({ metric, [a]: +f(ra).toFixed(2), [b]: +f(rb).toFixed(2) }));
  }, [ra, rb, a, b]);

  const forecast = year >= FIRST_FORECAST_YEAR;

  return (
    <div className="space-y-6">
      <AppNav />

      {/* Header + controls */}
      <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Compare HEART Scores</h1>
            <p className="text-gray-600 mt-1">Two countries, side by side, for any year from 2019 to 2030.</p>
          </div>
          <div role="tablist" aria-label="Comparison view" className="inline-flex rounded-xl bg-gray-100 p-1">
            {([["year", "Single year"], ["trend", "Trend 2019–2030"]] as const).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={view === id}
                onClick={() => setView(id)}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition ${view === id ? "bg-brand-600 text-white shadow" : "text-gray-600 hover:text-gray-900"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <CountrySelect label="Country A" value={a} onChange={setA} list={list} exclude={b} />
          <CountrySelect label="Country B" value={b} onChange={setB} list={list} exclude={a} />
        </div>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            {view === "year" ? "Year" : "Highlighted year"}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(years.length ? years : [2025]).map((y) => {
              const f = y >= FIRST_FORECAST_YEAR;
              const active = y === year;
              return (
                <button
                  key={y}
                  onClick={() => setYear(y)}
                  aria-pressed={active}
                  className={`min-w-[64px] rounded-lg px-3 py-1.5 text-sm font-semibold border transition ${
                    active
                      ? f ? "bg-amber-500 border-amber-500 text-white shadow" : "bg-brand-600 border-brand-600 text-white shadow"
                      : f ? "border-amber-200 bg-amber-50 text-amber-800 hover:border-amber-400" : "border-gray-200 bg-white text-gray-700 hover:border-brand-300"
                  }`}
                >
                  {y}
                  {f && <span className="block text-[9px] font-bold uppercase leading-none opacity-80">Fcst</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`mt-5 rounded-xl px-4 py-3 text-sm flex items-center gap-3 ${forecast ? "bg-amber-50 border border-amber-200 text-amber-900" : "bg-emerald-50 border border-emerald-200 text-emerald-900"}`}>
          <YearBadge year={year} />
          <span>
            {forecast
              ? `All ${year} figures below are HEART model forecasts, not reported data.`
              : `All ${year} figures below are reported data.`}
          </span>
        </div>
      </div>

      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-800">{error}</div>}
      {!error && !ready && <div className="h-64 rounded-2xl bg-white border border-gray-100 animate-pulse" />}

      {ready && sa && sb && ra && rb && view === "year" && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ScoreCard s={sa} row={ra} color={COLOR_A} />
            <ScoreCard s={sb} row={rb} color={COLOR_B} />
          </div>

          <Panel title="HEART Value components (% of GDP)" sub={<YearBadge year={year} />}>
            <ResponsiveContainer width="100%" height={380}>
              <RadarChart data={radar} outerRadius="72%">
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" tick={{ fill: "#1f2937", fontSize: 12, fontWeight: 600 }} />
                <PolarRadiusAxis tick={{ fontSize: 10 }} />
                <Radar name={a} dataKey={a} stroke={COLOR_A} fill={COLOR_A} fillOpacity={0.45} />
                <Radar name={b} dataKey={b} stroke={COLOR_B} fill={COLOR_B} fillOpacity={0.45} />
                <Tooltip formatter={(v: number) => `${v.toFixed(2)}%`} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </Panel>

          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">
            <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-gray-900">Detailed comparison</h3>
              <YearBadge year={year} />
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                  <tr>
                    <th className="px-6 py-3 text-left font-semibold">Metric ({year})</th>
                    <th className="px-6 py-3 text-left font-semibold">{a}</th>
                    <th className="px-6 py-3 text-left font-semibold">{b}</th>
                    <th className="px-6 py-3 text-left font-semibold">Difference (A − B)</th>
                  </tr>
                </thead>
                {METRICS.map((g) => (
                  <tbody key={g.group} className="divide-y divide-gray-100">
                    <tr className="bg-brand-50/60">
                      <td colSpan={4} className="px-6 py-2 text-xs font-bold uppercase tracking-wider text-brand-700">{g.group}</td>
                    </tr>
                    {g.items.map((m) => {
                      const va = m.get(ra);
                      const vb = m.get(rb);
                      const aWins = m.higherIsBetter === null || va === vb ? null : m.higherIsBetter ? va > vb : va < vb;
                      const diff = va - vb;
                      return (
                        <tr key={m.label} className="hover:bg-gray-50">
                          <td className="px-6 py-3 font-medium text-gray-900 whitespace-nowrap">{m.label}</td>
                          <td className={`px-6 py-3 whitespace-nowrap ${aWins === true ? "text-emerald-700 font-semibold" : "text-gray-800"}`}>{m.fmt(va)}</td>
                          <td className={`px-6 py-3 whitespace-nowrap ${aWins === false ? "text-emerald-700 font-semibold" : "text-gray-800"}`}>{m.fmt(vb)}</td>
                          <td className="px-6 py-3 whitespace-nowrap text-gray-600">{diff > 0 ? "+" : diff < 0 ? "−" : ""}{m.fmt(Math.abs(diff))}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                ))}
              </table>
            </div>
            <p className="px-6 py-3 text-xs text-gray-500 border-t border-gray-100">Green marks the stronger value for that metric. Population is shown without a judgement.</p>
          </div>
        </>
      )}

      {ready && sa && sb && view === "trend" && (
        <>
          <Panel
            title="Heart Value (Resilience), 2019–2030"
            sub={<span className="text-xs text-gray-500">Shaded area = forecast years</span>}
          >
            <ResponsiveContainer width="100%" height={340}>
              <LineChart data={trend} margin={{ left: 8, right: 16, top: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" />
                <ReferenceArea x1={String(FIRST_FORECAST_YEAR)} x2="2030" fill="#fef3c7" fillOpacity={0.55} />
                <ReferenceLine x={String(year)} stroke="#94a3b8" strokeDasharray="4 4" label={{ value: String(year), fontSize: 11, fill: "#475569", position: "top" }} />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v: number) => v.toFixed(2)} tick={{ fontSize: 12 }} width={48} />
                <Tooltip formatter={(v: number) => v.toFixed(3)} />
                <Legend />
                <Line type="monotone" dataKey={`${a} HV`} name={a} stroke={COLOR_A} strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey={`${b} HV`} name={b} stroke={COLOR_B} strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Panel>

          <Panel title="Heart Affordability Value (HAV), 2019–2030">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trend} margin={{ left: 8, right: 16, top: 8, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef2f7" />
                <ReferenceArea x1={String(FIRST_FORECAST_YEAR)} x2="2030" fill="#fef3c7" fillOpacity={0.55} />
                <ReferenceLine x={String(year)} stroke="#94a3b8" strokeDasharray="4 4" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={usd} tick={{ fontSize: 12 }} width={64} />
                <Tooltip formatter={(v: number) => usd(v)} />
                <Legend />
                <Line type="monotone" dataKey={`${a} HAV`} name={a} stroke={COLOR_A} strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey={`${b} HAV`} name={b} stroke={COLOR_B} strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </Panel>

          <Panel title="HEART Score by year">
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-center">
                <thead>
                  <tr className="text-xs uppercase tracking-wider text-gray-500">
                    <th className="px-3 py-2 text-left">Country</th>
                    {sa.rows.map((r) => (
                      <th key={r.year} className={`px-3 py-2 ${r.year >= FIRST_FORECAST_YEAR ? "bg-amber-50 text-amber-800" : ""} ${r.year === year ? "ring-2 ring-inset ring-brand-400 rounded-md" : ""}`}>
                        {r.year}
                        {r.year >= FIRST_FORECAST_YEAR && <span className="block text-[9px]">Fcst</span>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[sa, sb].map((s, i) => (
                    <tr key={s.country}>
                      <td className="px-3 py-3 text-left font-semibold whitespace-nowrap" style={{ color: i === 0 ? COLOR_A : COLOR_B }}>
                        {FLAGS[s.iso] || ""} {s.country}
                      </td>
                      {s.rows.map((r) => (
                        <td key={r.year} className={`px-3 py-3 font-bold text-gray-800 whitespace-nowrap ${r.year >= FIRST_FORECAST_YEAR ? "bg-amber-50/60" : ""}`}>
                          {r.heartScore}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </>
      )}
    </div>
  );
}
