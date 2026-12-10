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

function EditorialTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-[#D6CEC0] bg-[#FFFFFF] px-3 py-2 text-xs shadow-lg">
      {label && <p className="mb-1 font-mono text-[11px] text-[#78716C]">{label}</p>}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 py-0.5">
          <span className="flex items-center gap-1.5 text-[#57534E]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color || entry.payload?.color || '#C2410C' }}
            />
            {entry.name}
          </span>
          <span className="font-mono font-semibold tabular-nums text-[#1C1917]">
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
    <section id="economics" className="mx-auto max-w-6xl px-6 py-18">
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E7E0D5] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#C2410C]">
            Chapter 01 — Supply Telemetry & Unit Economics
          </p>
          <h2 className="font-editorial mt-1.5 text-3xl tracking-tight text-[#1C1917] md:text-4xl">
            Onboarding Drop-Offs & Payback Model
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-[#57534E]">
            Diagnosing where marketplace supply leaks before Day 7 and modeling payback velocity for{' '}
            <span className="font-mono font-medium text-[#1C1917]">{selectedCity.label}</span>.
          </p>
        </div>

        <div className="tactile-card inline-flex items-center gap-3 rounded-xl px-4 py-2.5 text-xs">
          <span className="h-2 w-2 rounded-full bg-[#15803D]" />
          <span className="text-[#57534E]">Active Utilization</span>
          <span className="font-mono font-semibold tabular-nums text-[#1C1917]">
            {selectedCity.utilization}%
          </span>
        </div>
      </div>

      {/* Row 1: Drop-Off Donut + 8-Week Retention Cohort */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <article className="tactile-card snappy-transition flex flex-col justify-between rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917]">Onboarding Drop-Off Breakdown</h3>
              <p className="mt-0.5 text-xs text-[#78716C]">Select a slice to inspect the field ops fix</p>
            </div>
            <span className="rounded-md border border-[#E7E0D5] bg-[#FAF7F2] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#C2410C]">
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
                    stroke="#FFFFFF"
                    strokeWidth={2}
                    onMouseEnter={(_, idx) => setActiveDropoffIdx(idx)}
                  >
                    {DROPOFF_REASONS.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                        opacity={idx === activeDropoffIdx ? 1 : 0.45}
                        className="snappy-transition cursor-pointer outline-none"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<EditorialTooltip />} />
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
                    className={`snappy-transition flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs ${
                      active
                        ? 'border-[#C2410C]/40 bg-[#C2410C]/8 text-[#1C1917] shadow-xs'
                        : 'border-[#E7E0D5] bg-[#FAF7F2] text-[#57534E] hover:border-[#D6CEC0] hover:text-[#1C1917]'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate font-medium">{item.name}</span>
                    </span>
                    <span className="ml-2 font-mono font-semibold tabular-nums text-[#1C1917]">
                      {item.value}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] p-3.5 text-xs">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C2410C]">
              Ops Fix — {activeDropoff.name}
            </span>
            <p className="mt-1 leading-relaxed text-[#57534E]">{activeDropoff.fix}</p>
          </div>
        </article>

        <article className="tactile-card snappy-transition flex flex-col justify-between rounded-2xl p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917]">8-Week Supply Cohort Retention</h3>
              <p className="mt-0.5 text-xs text-[#78716C]">
                Standard onboarding vs. 48h shadow-shift + WhatsApp OCR protocol
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 font-medium text-[#1C1917]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#C2410C]" />
                Nudged (74% W8)
              </span>
              <span className="flex items-center gap-1.5 text-[#78716C]">
                <span className="h-2.5 w-2.5 rounded-full bg-[#A8A29E]" />
                Standard (35% W8)
              </span>
            </div>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={COHORT_RETENTION} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="editorialNudgedFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C2410C" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#C2410C" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#E7E0D5" vertical={false} />
                <XAxis
                  dataKey="week"
                  tick={{ fill: '#78716C', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: '#78716C', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<EditorialTooltip />} />
                <Area
                  type="monotone"
                  dataKey="nudged"
                  name="Nudged Retention"
                  stroke="#C2410C"
                  strokeWidth={2.25}
                  fill="url(#editorialNudgedFill)"
                />
                <Area
                  type="monotone"
                  dataKey="standard"
                  name="Standard Retention"
                  stroke="#A8A29E"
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
        <article className="tactile-card snappy-transition rounded-2xl p-6 lg:col-span-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-sm font-semibold text-[#1C1917]">Acquisition Channel CAC (₹)</h3>
              <p className="mt-0.5 text-xs text-[#78716C]">
                Provider-led referrals outperform paid field agencies by 3.8x
              </p>
            </div>
            <IndianRupee className="h-4 w-4 text-[#C2410C]" />
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={CHANNEL_UNIT_ECONOMICS}
                layout="vertical"
                margin={{ top: 0, right: 24, left: 10, bottom: 0 }}
              >
                <CartesianGrid stroke="#E7E0D5" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="channel"
                  width={130}
                  tick={{ fill: '#57534E', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<EditorialTooltip />} cursor={{ fill: 'rgba(28,25,23,0.03)' }} />
                <Bar dataKey="cac" name="CAC" radius={[0, 6, 6, 0]} barSize={22}>
                  {CHANNEL_UNIT_ECONOMICS.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={idx === 0 ? '#C2410C' : idx === 1 ? '#D97706' : '#D6CEC0'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="tactile-card snappy-transition flex flex-col justify-between rounded-2xl p-6 lg:col-span-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
                <Calculator className="h-4 w-4 text-[#C2410C]" />
                Live Unit Economics Simulator
              </h3>
              <p className="mt-0.5 text-xs text-[#78716C]">
                Stress-test CAC payback and LTV:CAC before scaling city spend
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAutoKycBot((v) => !v)}
              className={`snappy-transition rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium ${
                autoKycBot
                  ? 'border-[#15803D]/30 bg-[#15803D]/10 text-[#15803D]'
                  : 'border-[#E7E0D5] bg-[#FAF7F2] text-[#78716C]'
              }`}
            >
              WhatsApp KYC Bot: {autoKycBot ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="my-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-[#57534E]">Base Provider CAC</span>
                <span className="font-mono font-medium tabular-nums text-[#1C1917]">₹{providerCac}</span>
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
                <span className="text-[#57534E]">Jobs / Provider / Wk</span>
                <span className="font-mono font-medium tabular-nums text-[#1C1917]">{jobsPerWeek}</span>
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
                <span className="text-[#57534E]">Avg. Order Value</span>
                <span className="font-mono font-medium tabular-nums text-[#1C1917]">₹{aovInr}</span>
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
                <span className="text-[#57534E]">Platform Take Rate</span>
                <span className="font-mono font-medium tabular-nums text-[#1C1917]">{takeRate}%</span>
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

          <div className="grid grid-cols-3 gap-3 border-t border-[#E7E0D5] pt-4">
            <div className="rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] p-3">
              <p className="flex items-center gap-1 text-[11px] text-[#78716C]">
                <Timer className="h-3 w-3 text-[#C2410C]" /> CAC Payback
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#C2410C]">
                {economics.paybackWeeks}w
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] p-3">
              <p className="flex items-center gap-1 text-[11px] text-[#78716C]">
                <ShieldCheck className="h-3 w-3 text-[#15803D]" /> LTV : CAC
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#1C1917]">
                {economics.ltvCacRatio}x
              </p>
            </div>
            <div className="rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] p-3">
              <p className="text-[11px] text-[#78716C]">Monthly Net / Pro</p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-[#1C1917]">
                ₹{economics.monthlyContribution.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
