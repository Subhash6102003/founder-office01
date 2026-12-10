import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Search, UserPlus } from 'lucide-react';
import { CITIES, ONBOARDING_STAGES } from '../data/supplyData';

export default function OnboardingPipeline({
  providers,
  selectedCityId,
  onAdvanceStage,
  onOpenOnboard,
}) {
  const [stageFilter, setStageFilter] = useState('All');
  const [query, setQuery] = useState('');

  const cityLabelMap = useMemo(
    () => Object.fromEntries(CITIES.map((c) => [c.id, c.label])),
    []
  );

  const stageCounts = useMemo(() => {
    const scoped = providers.filter(
      (p) => selectedCityId === 'all' || p.city === selectedCityId
    );
    return ONBOARDING_STAGES.map((stage) => ({
      stage,
      count: scoped.filter((p) => p.stage === stage).length,
    }));
  }, [providers, selectedCityId]);

  const filteredProviders = useMemo(() => {
    return providers.filter((p) => {
      const matchCity = selectedCityId === 'all' || p.city === selectedCityId;
      const matchStage = stageFilter === 'All' || p.stage === stageFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.channel.toLowerCase().includes(q);
      return matchCity && matchStage && matchQuery;
    });
  }, [providers, selectedCityId, stageFilter, query]);

  return (
    <section id="pipeline" className="mx-auto max-w-6xl px-6 pb-24 pt-4">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
          02 / 7-Day Supply Activation Pipeline
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
          Live Provider Onboarding & SLA Tracker
        </h2>
      </div>

      {/* Stage Summary Strip */}
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stageCounts.map((item, idx) => (
          <button
            key={item.stage}
            type="button"
            onClick={() => setStageFilter(stageFilter === item.stage ? 'All' : item.stage)}
            className={`snappy-transition rounded-xl border p-4 text-left ${
              stageFilter === item.stage
                ? 'border-amber-500/50 bg-amber-500/10'
                : 'border-white/10 bg-[#111114] hover:border-white/20'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-zinc-500">0{idx + 1}</span>
              <span className="font-mono text-xs text-amber-400">
                {stageFilter === item.stage ? 'Filtered' : 'Stage'}
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-400">{item.stage}</p>
            <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-white">
              {item.count}
            </p>
          </button>
        ))}
      </div>

      {/* Provider Table */}
      <div className="rounded-xl border border-white/10 bg-[#111114]">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-5 md:flex-row md:items-center">
          <div>
            <h3 className="text-base font-medium text-white">Provider Activation Ledger</h3>
            <p className="mt-0.5 text-xs text-zinc-400">
              Advance any provider through KYC → Training → Active, or onboard a new supplier.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or category..."
                className="snappy-transition w-48 rounded-lg border border-white/10 bg-[#09090b] py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-amber-500/50 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={onOpenOnboard}
              className="snappy-transition inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Onboard Supplier
            </button>
          </div>
        </div>

        {filteredProviders.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <p className="text-sm font-medium text-zinc-200">No providers match current filters</p>
            <p className="mt-1 text-xs text-zinc-500">
              Reset the stage filter or clear your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setStageFilter('All');
                setQuery('');
              }}
              className="snappy-transition mt-4 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-zinc-200 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  <th className="px-5 py-3 font-medium">ID</th>
                  <th className="px-5 py-3 font-medium">Provider</th>
                  <th className="px-5 py-3 font-medium">City</th>
                  <th className="px-5 py-3 font-medium">Channel</th>
                  <th className="px-5 py-3 font-medium">SLA</th>
                  <th className="px-5 py-3 font-medium">Stage</th>
                  <th className="px-5 py-3 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredProviders.map((provider) => {
                  const isFinal = provider.stage === 'Active';
                  return (
                    <tr key={provider.id} className="snappy-transition hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5 font-mono text-zinc-500">{provider.id}</td>
                      <td className="px-5 py-3.5">
                        <div className="font-medium text-white">{provider.name}</div>
                        <div className="text-[11px] text-zinc-400">{provider.category}</div>
                      </td>
                      <td className="px-5 py-3.5 text-zinc-300">
                        {cityLabelMap[provider.city] || provider.city}
                      </td>
                      <td className="px-5 py-3.5 text-zinc-400">{provider.channel}</td>
                      <td className="px-5 py-3.5 font-mono tabular-nums text-zinc-200">
                        {provider.slaScore}%
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                            isFinal
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {isFinal && <CheckCircle2 className="h-3 w-3" />}
                          {provider.stage}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {isFinal ? (
                          <span className="font-mono text-[11px] tabular-nums text-zinc-400">
                            {provider.jobsWeek} jobs/wk
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onAdvanceStage(provider.id)}
                            className="snappy-transition inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-200 hover:border-amber-500/40 hover:bg-amber-500/15 hover:text-amber-300"
                          >
                            Advance
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
