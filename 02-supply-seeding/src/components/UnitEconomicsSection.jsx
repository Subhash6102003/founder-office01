import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Calculator, IndianRupee, ShieldCheck, Timer } from 'lucide-react';
import {
  CHANNEL_UNIT_ECONOMICS,
  COHORT_RETENTION,
  DROPOFF_REASONS,
} from '../data/supplyData';

function SupplyTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-white/15 bg-[#111114]/95 px-3 py-2 text-xs shadow-xl backdrop-blur-md">
      {label && <p className="mb-1 font-mono text-[11px] text-zinc-400">{label}</p>}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 py-0.5">
          <span className="flex items-center gap-1.5 text-zinc-200">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color || entry.payload?.color || '#f59e0b' }}
            />
            {entry.name}
          </span>
          <span className="font-mono font-medium tabular-nums text-white">
            {entry.value}
            {entry.name === 'CAC' ? ' ₹' : entry.name.includes('Retention') ? '%' : ''}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function UnitEconomicsSection({ selectedCity }) {
  const [activeDropoffIdx, setActiveDropoffIdx] = useState(0);

  // Unit Economics Simulator state
  const [providerCac, setProviderCac] = useState(540);
  const [jobsPerWeek, setJobsPerWeek] = useState(12);
  const [aovInr, setAovInr] = useState(499);
  const [takeRate, setTakeRate] = useState(22);
  const [autoKycBot, setAutoKycBot] = useState(true);

  const economics = useMemo(() => {
    const effectiveCac = autoKycBot ? Math.round(providerCac * 0.78) : providerCac;
    const weeklyGmv = jobsPerWeek * aovInr;
    const weeklyNetRev = Math.round(weeklyGmv * (takeRate / 100));
    const monthlyContribution = weeklyNetRev * 4;
    const paybackWeeks = weeklyNetRev > 0 ? (effectiveCac / weeklyNetRev).toFixed(1) : '∞';
    // Assume 6-month active lifespan with autoKycBot vs 3.5 months without
    const lifespanMonths = autoKycBot ? 6 : 3.5;
    const ltv = Math.round(monthlyContribution * lifespanMonths);
    const ltvCacRatio = effectiveCac > 0 ? (ltv / effectiveCac).toFixed(1) : '0';

    return {
      effectiveCac,
      monthlyContribution,
      paybackWeeks,
      ltvCacRatio,
    };
  }, [providerCac, jobsPerWeek, aovInr, takeRate, autoKycBot]);

  const activeDropoff = DROPOFF_REASONS[activeDropoffIdx];

  return (
    <section id="economics" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
            01 / Supply Telemetry & Unit Economics
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Onboarding Drop-Offs & Payback Model
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-zinc-400">
            Diagnosing where marketplace supply leaks before Day 7 and modeling payback velocity for{' '}
            <span className="font-mono text-zinc-200">{selectedCity.label}</span>.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111114] px-3.5 py-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="text-zinc-400">Utilization:</span>
          <span className="font-mono font-semibold tabular-nums text-white">
            {selectedCity.utilization}%
          </span>
        </div>
      </div>

      {/* Row 1: Drop-off Donut Chart + 8-Week Retention Curve */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-medium text-white">Onboarding Drop-Off Breakdown</h3>
              <p className="mt-0.5 text-xs text-zinc-400">Click or hover a slice to inspect the operational fix</p>
            </div>
            <span className="rounded border border-amber-500/25 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] tabular-nums text-amber-300">
              7-Day Window
            </span>
          </div>

          <div className="my-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DROPOFF_REASONS}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={76}
                    paddingAngle={3}
                    stroke="none"
                    onMouseEnter={(_, idx) => setActiveDropoffIdx(idx)}
                  >
                    {DROPOFF_REASONS.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                        opacity={idx === activeDropoffIdx ? 1 : 0.4}
                        className="snappy-transition cursor-pointer outline-none"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<SupplyTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {DROPOFF_REASONS.map((item, idx) => {
                const active = idx === activeDropoffIdx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setActiveDropoffIdx(idx)}
                    onClick={() => setActiveDropoffIdx(idx)}
                    className={`snappy-transition flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-left text-xs ${
                      active
                        ? 'border-amber-500/40 bg-amber-500/10 text-white'
                        : 'border-white/5 bg-white/[0.02] text-zinc-400 hover:border-white/15 hover:text-zinc-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.name}</span>
                    </span>
                    <span className="ml-2 font-mono tabular-nums text-white">{item.value}%</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#09090b] p-3 text-xs">
            <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
              Ops Fix ({activeDropoff.name}):
            </span>
            <p className="mt-1 text-zinc-300">{activeDropoff.fix}</p>
          </div>
        </article>

        {/* 8-Week Supply Retention Cohort Graph */}
        <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-medium text-white">8-Week Supply Cohort Retention</h3>
              <p className="mt-0.5 text-xs text-zinc-400">
                Standard onboarding vs. 48h shadow-shift + WhatsApp OCR protocol
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-zinc-200">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Nudged Protocol (74% W8)
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-zinc-500" />
                Standard (35% W8)
              </span>
            </div>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={COHORT_RETENTION} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="nudgedFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="week"
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<SupplyTooltip />} />
                <Area
                  type="monotone"
                  dataKey="nudged"
                  name="Nudged Retention"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fill="url(#nudgedFill)"
                />
                <Area
                  type="monotone"
                  dataKey="standard"
                  name="Standard Retention"
                  stroke="#71717a"
                  strokeWidth={1.75}
                  strokeDasharray="4 4"
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      {/* Row 2: Channel CAC Bar Graph + Interactive Unit Economics Simulator */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <article className="rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-sm font-medium text-white">Acquisition Channel CAC (₹)</h3>
              <p className="mt-0.5 text-xs text-zinc-400">
                Provider-led referrals outperform paid agencies by 3.8x
              </p>
            </div>
            <IndianRupee className="h-4 w-4 text-amber-400" />
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CHANNEL_UNIT_ECONOMICS}
                layout="vertical"
                margin={{ top: 0, right: 24, left: 10, bottom: 0 }}
              >
                <CartesianGrid stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="channel"
                  width={130}
                  tick={{ fill: '#d4d4d8', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<SupplyTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                <Bar dataKey="cac" name="CAC" radius={[0, 6, 6, 0]} barSize={20}>
                  {CHANNEL_UNIT_ECONOMICS.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={idx === 0 ? '#f59e0b' : `rgba(255,255,255,${0.28 - idx * 0.05})`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        {/* Interactive Unit Economics & Payback Simulator */}
        <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-medium text-white">
                <Calculator className="h-4 w-4 text-amber-400" />
                Live Unit Economics Simulator
              </h3>
              <p className="mt-0.5 text-xs text-zinc-400">
                Stress-test CAC payback and LTV:CAC before scaling city spend
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAutoKycBot((v) => !v)}
              className={`snappy-transition rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                autoKycBot
                  ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                  : 'border-white/15 bg-white/5 text-zinc-400'
              }`}
            >
              WhatsApp KYC Bot: {autoKycBot ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="my-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-zinc-400">Base Provider CAC</span>
                <span className="font-mono tabular-nums text-white">₹{providerCac}</span>
              </div>
              <input
                type="range"
                min={200}
                max={1500}
                step={20}
                value={providerCac}
                onChange={(e) => setProviderCac(Number(e.target.value))}
                className="supply-slider w-full"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-zinc-400">Jobs / Provider / Wk</span>
                <span className="font-mono tabular-nums text-white">{jobsPerWeek}</span>
              </div>
              <input
                type="range"
                min={4}
                max={25}
                step={1}
                value={jobsPerWeek}
                onChange={(e) => setJobsPerWeek(Number(e.target.value))}
                className="supply-slider w-full"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-zinc-400">Avg. Order Value</span>
                <span className="font-mono tabular-nums text-white">₹{aovInr}</span>
              </div>
              <input
                type="range"
                min={249}
                max={1499}
                step={50}
                value={aovInr}
                onChange={(e) => setAovInr(Number(e.target.value))}
                className="supply-slider w-full"
              />
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-zinc-400">Platform Take Rate</span>
                <span className="font-mono tabular-nums text-white">{takeRate}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={35}
                step={1}
                value={takeRate}
                onChange={(e) => setTakeRate(Number(e.target.value))}
                className="supply-slider w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                <Timer className="h-3 w-3 text-amber-400" /> CAC Payback
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-amber-400">
                {economics.paybackWeeks}w
              </p>
            </div>
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                <ShieldCheck className="h-3 w-3 text-amber-400" /> LTV : CAC
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                {economics.ltvCacRatio}x
              </p>
            </div>
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <p className="text-[11px] text-zinc-400">Monthly Net / Pro</p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                ₹{economics.monthlyContribution.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
