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
import { SlidersHorizontal, TrendingUp, Users, Zap } from 'lucide-react';
import {
  CHANNEL_ATTRIBUTION,
  DAILY_GROWTH_SERIES,
  FUNNEL_STAGES,
} from '../data/communityData';

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="rounded-lg border border-white/15 bg-[#111114]/95 px-3 py-2 text-xs shadow-xl backdrop-blur-md">
      {label && <p className="mb-1 font-mono text-[11px] text-zinc-400">{label}</p>}
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-4 py-0.5">
          <span className="flex items-center gap-1.5 text-zinc-200">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: entry.color || entry.payload?.color || '#10b981' }}
            />
            {entry.name}
          </span>
          <span className="font-mono font-medium tabular-nums text-white">
            {entry.value}
            {entry.name === 'Share' ? '%' : ''}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsSection({ selectedTrack, attendeeCount }) {
  const [activeChannelIdx, setActiveChannelIdx] = useState(0);

  // Interactive Cold-Start Simulator state
  const [dailyOutreach, setDailyOutreach] = useState(65);
  const [replyRate, setReplyRate] = useState(38);
  const [referralBoost, setReferralBoost] = useState(1.25);
  const [reminderProtocol, setReminderProtocol] = useState(true);

  const simulation = useMemo(() => {
    const showUpRate = reminderProtocol ? 0.86 : 0.58;
    const dailyApplications = Math.round((dailyOutreach * (replyRate / 100)) * 0.62 * referralBoost);
    const total10DayApps = dailyApplications * 10;
    const approvedSeats = Math.min(120, Math.round(total10DayApps * 0.72));
    const expectedShowUps = Math.round(approvedSeats * showUpRate);
    const daysToFill = dailyApplications > 0 ? Math.max(1, Math.ceil(120 / (dailyApplications * 0.72))) : 99;

    return {
      dailyApplications,
      total10DayApps,
      approvedSeats,
      expectedShowUps,
      showUpRate: Math.round(showUpRate * 100),
      daysToFill,
    };
  }, [dailyOutreach, replyRate, referralBoost, reminderProtocol]);

  const activeChannel = CHANNEL_ATTRIBUTION[activeChannelIdx];

  return (
    <section id="analytics" className="mx-auto max-w-6xl px-6 py-20">
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            01 / Live Telemetry & Attribution
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            Zero-Budget Acquisition Engine
          </h2>
          <p className="mt-1.5 max-w-xl text-sm text-zinc-400">
            Real-time breakdown of how 120 curated seats are sourced across outbound DMs, X threads, and partner guilds—filtered for{' '}
            <span className="font-mono text-zinc-200">{selectedTrack.label}</span>.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#111114] px-3.5 py-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="text-zinc-400">Active Roster:</span>
          <span className="font-mono font-semibold tabular-nums text-white">{attendeeCount} / 120</span>
        </div>
      </div>

      {/* Bento Grid: Pie Chart + Growth Area Chart */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Channel Attribution Donut / Pie Chart */}
        <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-sm font-medium text-white">Channel Attribution</h3>
              <p className="mt-0.5 text-xs text-zinc-400">Share of qualified applications by source</p>
            </div>
            <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] tabular-nums text-emerald-300">
              ₹0 Paid CAC
            </span>
          </div>

          <div className="my-4 grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={CHANNEL_ATTRIBUTION}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                    stroke="none"
                    onMouseEnter={(_, idx) => setActiveChannelIdx(idx)}
                  >
                    {CHANNEL_ATTRIBUTION.map((entry, idx) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                        opacity={idx === activeChannelIdx ? 1 : 0.45}
                        className="snappy-transition cursor-pointer outline-none"
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2">
              {CHANNEL_ATTRIBUTION.map((item, idx) => {
                const isSelected = idx === activeChannelIdx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setActiveChannelIdx(idx)}
                    onClick={() => setActiveChannelIdx(idx)}
                    className={`snappy-transition flex w-full items-center justify-between rounded-lg border px-2.5 py-2 text-left text-xs ${
                      isSelected
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-white'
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

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs">
            <span className="text-zinc-400">
              Selected: <strong className="font-medium text-zinc-200">{activeChannel.name}</strong>
            </span>
            <span className="font-mono tabular-nums text-emerald-400">
              {activeChannel.conversion}% RSVP conv.
            </span>
          </div>
        </article>

        {/* 10-Day Growth Area Graph */}
        <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-medium text-white">10-Day Cold-Start Velocity</h3>
              <p className="mt-0.5 text-xs text-zinc-400">Cumulative applications vs. confirmed seats</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Applications
              </span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                <span className="h-2 w-2 rounded-full bg-zinc-400" />
                Confirmed
              </span>
            </div>
          </div>

          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DAILY_GROWTH_SERIES} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="appsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                <XAxis
                  dataKey="day"
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: '#71717a', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<ChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="signups"
                  name="Applications"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#appsFill)"
                />
                <Area
                  type="monotone"
                  dataKey="confirmed"
                  name="Confirmed"
                  stroke="#a1a1aa"
                  strokeWidth={1.75}
                  strokeDasharray="4 4"
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>
      </div>

      {/* Second Row: Conversion Funnel Bar Chart + Interactive Simulator */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Funnel Bar Graph */}
        <article className="rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-6">
          <div className="mb-4 flex items-start justify-between">
            <div>
              <h3 className="text-sm font-medium text-white">Outreach-to-Room Conversion Funnel</h3>
              <p className="mt-0.5 text-xs text-zinc-400">Drop-off telemetry from cold touch to physical check-in</p>
            </div>
            <TrendingUp className="h-4 w-4 text-emerald-400" />
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={FUNNEL_STAGES}
                layout="vertical"
                margin={{ top: 0, right: 24, left: 10, bottom: 0 }}
              >
                <CartesianGrid stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="stage"
                  width={145}
                  tick={{ fill: '#d4d4d8', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<ChartTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                <Bar dataKey="count" name="People" radius={[0, 6, 6, 0]} barSize={20}>
                  {FUNNEL_STAGES.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={idx === FUNNEL_STAGES.length - 1 ? '#10b981' : `rgba(255,255,255,${0.26 - idx * 0.03})`}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>

        {/* Interactive Show-Up & Capacity Simulator (affectui dial aesthetic) */}
        <article className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#111114] p-5 lg:col-span-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-medium text-white">
                <SlidersHorizontal className="h-4 w-4 text-emerald-400" />
                Cold-Start Capacity Simulator
              </h3>
              <p className="mt-0.5 text-xs text-zinc-400">
                Tune outreach volume & retention levers to model room fill-rate
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReminderProtocol((v) => !v)}
              className={`snappy-transition rounded-md border px-2.5 py-1 font-mono text-[11px] ${
                reminderProtocol
                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                  : 'border-white/15 bg-white/5 text-zinc-400'
              }`}
            >
              48h Protocol: {reminderProtocol ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="my-5 space-y-4">
            <div>
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-zinc-400">Daily Personalized DMs</span>
                <span className="font-mono tabular-nums text-white">{dailyOutreach} / day</span>
              </div>
              <input
                type="range"
                min={20}
                max={150}
                step={5}
                value={dailyOutreach}
                onChange={(e) => setDailyOutreach(Number(e.target.value))}
                className="guild-slider w-full"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-zinc-400">DM Positive Reply Rate</span>
                <span className="font-mono tabular-nums text-white">{replyRate}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={70}
                step={2}
                value={replyRate}
                onChange={(e) => setReplyRate(Number(e.target.value))}
                className="guild-slider w-full"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="text-zinc-400">Peer Referral Multiplier</span>
                <span className="font-mono tabular-nums text-white">{referralBoost.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={1}
                max={2}
                step={0.05}
                value={referralBoost}
                onChange={(e) => setReferralBoost(Number(e.target.value))}
                className="guild-slider w-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-4">
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                <Users className="h-3 w-3 text-emerald-400" /> Expected in Room
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                {simulation.expectedShowUps}
                <span className="ml-1 text-xs font-normal text-zinc-500">/ 120</span>
              </p>
            </div>
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                <Zap className="h-3 w-3 text-emerald-400" /> Show-Up Rate
              </p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-emerald-400">
                {simulation.showUpRate}%
              </p>
            </div>
            <div className="rounded-lg border border-white/5 bg-white/[0.02] p-3">
              <p className="text-[11px] text-zinc-400">Days to Fill</p>
              <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-white">
                {simulation.daysToFill}d
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
