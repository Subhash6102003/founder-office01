import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileText,
  RotateCcw,
  Search,
  UserPlus,
} from 'lucide-react';
import { CITIES, ONBOARDING_STAGES } from '../data/supplyData';

export default function OnboardingPipeline({
  providers,
  selectedCityId,
  onAdvanceStage,
  onOpenOnboard,
  onSelectProvider,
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
        p.channel.toLowerCase().includes(q) ||
        (p.zone || '').toLowerCase().includes(q);
      return matchCity && matchStage && matchQuery;
    });
  }, [providers, selectedCityId, stageFilter, query]);

  const handleExportCsv = () => {
    const headers = ['ID', 'Name', 'Phone', 'Category', 'City', 'Zone', 'Channel', 'Stage', 'SLA%', 'Jobs/Wk', 'WeeklyEarnings'];
    const rows = filteredProviders.map((p) => [
      p.id,
      `"${p.name}"`,
      `"${p.phone || ''}"`,
      `"${p.category}"`,
      cityLabelMap[p.city] || p.city,
      `"${p.zone || ''}"`,
      `"${p.channel}"`,
      p.stage,
      p.slaScore,
      p.jobsWeek,
      p.weeklyEarnings || 0,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'supplypulse-crm-roster.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="pipeline" className="mx-auto max-w-6xl px-6 pb-24 pt-4">
      <div className="mb-8 border-b border-[#E7E0D5] pb-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#C2410C]">
          Chapter 02 — 7-Day Onboarding & Provider CRM
        </p>
        <h2 className="font-editorial mt-1.5 text-3xl tracking-tight text-[#1C1917] md:text-4xl">
          Supply Activation Pipeline & Live CRM
        </h2>
        <p className="mt-1.5 text-sm text-[#57534E]">
          Click any provider row to open their full KYC checklist, WhatsApp nudge log, and payout record.
        </p>
      </div>

      {/* Stage Summary Tactile Strip */}
      <div className="mb-6 grid grid-cols-2 gap-3.5 md:grid-cols-4">
        {stageCounts.map((item, idx) => {
          const active = stageFilter === item.stage;
          return (
            <button
              key={item.stage}
              type="button"
              onClick={() => setStageFilter(active ? 'All' : item.stage)}
              className={`snappy-transition rounded-2xl border p-4 text-left ${
                active
                  ? 'border-[#C2410C] bg-[#FFFFFF] ring-2 ring-[#C2410C]/15'
                  : 'tactile-card hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#78716C]">0{idx + 1}</span>
                <span className="font-mono text-[11px] font-medium text-[#C2410C]">
                  {active ? 'Filtered' : 'Stage'}
                </span>
              </div>
              <p className="mt-2 text-xs font-medium text-[#57534E]">{item.stage}</p>
              <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-[#1C1917]">
                {item.count}
              </p>
            </button>
          );
        })}
      </div>

      {/* Provider CRM Ledger */}
      <div className="tactile-card overflow-hidden rounded-2xl">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E7E0D5] bg-[#FFFFFF] p-5 md:flex-row md:items-center">
          <div>
            <h3 className="text-base font-semibold text-[#1C1917]">Provider CRM & Activation Ledger</h3>
            <p className="mt-0.5 text-xs text-[#78716C]">
              End-to-end record: Intake → KYC OCR → Micro-Training → Active Payouts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#78716C]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name, zone, category..."
                className="snappy-transition w-52 rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] py-1.5 pl-8 pr-3 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C2410C] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleExportCsv}
              className="snappy-transition inline-flex items-center gap-1.5 rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:border-[#D6CEC0] hover:bg-[#F3EDE2]"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>

            <button
              type="button"
              onClick={onOpenOnboard}
              className="snappy-transition inline-flex items-center gap-1.5 rounded-xl bg-[#C2410C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#9A3412]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Onboard Supplier
            </button>
          </div>
        </div>

        {filteredProviders.length === 0 ? (
          <div className="flex flex-col items-center justify-center bg-[#FFFFFF] px-6 py-14 text-center">
            <p className="text-sm font-medium text-[#1C1917]">No providers match current filters</p>
            <p className="mt-1 text-xs text-[#78716C]">
              Reset the stage filter or clear your search query.
            </p>
            <button
              type="button"
              onClick={() => {
                setStageFilter('All');
                setQuery('');
              }}
              className="snappy-transition mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:bg-[#F3EDE2]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto bg-[#FFFFFF]">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E7E0D5] bg-[#FAF7F2] font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                  <th className="px-5 py-3 font-medium">ID</th>
                  <th className="px-5 py-3 font-medium">Provider & Zone</th>
                  <th className="px-5 py-3 font-medium">City</th>
                  <th className="px-5 py-3 font-medium">KYC Docs</th>
                  <th className="px-5 py-3 font-medium">SLA</th>
                  <th className="px-5 py-3 font-medium">Stage</th>
                  <th className="px-5 py-3 text-right font-medium">CRM / Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E0D5]">
                {filteredProviders.map((provider) => {
                  const isFinal = provider.stage === 'Active';
                  const docCount = Object.values(provider.kycDocs || {}).filter(Boolean).length;
                  return (
                    <tr
                      key={provider.id}
                      onClick={() => onSelectProvider(provider.id)}
                      className="snappy-transition cursor-pointer hover:bg-[#FAF7F2]"
                    >
                      <td className="px-5 py-3.5 font-mono text-[#78716C]">{provider.id}</td>
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-[#1C1917]">{provider.name}</div>
                        <div className="text-[11px] text-[#78716C]">
                          {provider.category} · {provider.zone}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-[#57534E]">
                        {cityLabelMap[provider.city] || provider.city}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-md border border-[#E7E0D5] bg-[#FAF7F2] px-2 py-0.5 font-mono text-[11px] tabular-nums text-[#57534E]">
                          {docCount}/4
                        </span>
                      </td>
                      <td className="px-5 py-3.5 font-mono font-medium tabular-nums text-[#1C1917]">
                        {provider.slaScore}%
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                            isFinal
                              ? 'bg-[#15803D]/12 text-[#15803D]'
                              : 'bg-[#C2410C]/12 text-[#C2410C]'
                          }`}
                        >
                          {isFinal && <CheckCircle2 className="h-3 w-3" />}
                          {provider.stage}
                        </span>
                      </td>
                      <td
                        className="px-5 py-3.5 text-right"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onSelectProvider(provider.id)}
                            className="snappy-transition inline-flex items-center gap-1 rounded-lg border border-[#E7E0D5] bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-medium text-[#1C1917] hover:border-[#D6CEC0] hover:bg-[#F3EDE2]"
                          >
                            <FileText className="h-3 w-3" />
                            CRM
                          </button>
                          {!isFinal && (
                            <button
                              type="button"
                              onClick={() => onAdvanceStage(provider.id)}
                              className="snappy-transition inline-flex items-center gap-1 rounded-lg bg-[#1C1917] px-2.5 py-1 text-[11px] font-medium text-white hover:bg-[#C2410C]"
                            >
                              Advance
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          )}
                        </div>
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
