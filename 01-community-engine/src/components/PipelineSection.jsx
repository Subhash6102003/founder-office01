import { useMemo, useState } from 'react';
import { CheckCircle2, Clock, RotateCcw, Search, UserPlus } from 'lucide-react';
import { PLAYBOOK_STEPS, TRACKS } from '../data/communityData';

export default function PipelineSection({ attendees, selectedTrackId, onOpenRsvp }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredAttendees = useMemo(() => {
    return attendees.filter((person) => {
      const matchesTrack = selectedTrackId === 'all' || person.track === selectedTrackId;
      const matchesStatus = statusFilter === 'All' || person.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        person.name.toLowerCase().includes(q) ||
        person.company.toLowerCase().includes(q) ||
        person.role.toLowerCase().includes(q);
      return matchesTrack && matchesStatus && matchesQuery;
    });
  }, [attendees, selectedTrackId, statusFilter, searchQuery]);

  const trackLabelMap = useMemo(() => {
    return Object.fromEntries(TRACKS.map((t) => [t.id, t.shortLabel]));
  }, []);

  return (
    <section id="playbook" className="mx-auto max-w-6xl px-6 pb-24 pt-6">
      {/* 0-to-100 Execution Playbook */}
      <div className="mb-14">
        <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
          02 / 0-to-100 Execution Playbook
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
          How the First 120 Operators Were Gathered
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PLAYBOOK_STEPS.map((step) => (
            <article
              key={step.phase}
              className="snappy-transition rounded-xl border border-white/10 bg-[#111114] p-5 hover:border-white/20"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-500">{step.phase}</span>
                <span className="rounded border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] tabular-nums text-emerald-300">
                  {step.metric}
                </span>
              </div>
              <h3 className="mt-3 text-base font-medium text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.detail}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Live Curated Roster / Pipeline Table */}
      <div id="roster" className="rounded-xl border border-white/10 bg-[#111114]">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 p-5 md:flex-row md:items-center">
          <div>
            <h3 className="text-base font-medium text-white">Live Curated Roster & Referral Ledger</h3>
            <p className="mt-0.5 text-xs text-zinc-400">
              Every RSVP below updates in real time—submit yours to test the pipeline.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search operator or company..."
                className="snappy-transition w-52 rounded-lg border border-white/10 bg-[#09090b] py-1.5 pl-8 pr-3 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-500/50 focus:outline-none"
              />
            </div>

            <div className="flex rounded-lg border border-white/10 bg-[#09090b] p-0.5 text-xs">
              {['All', 'Confirmed', 'Checked-In', 'Waitlist'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`snappy-transition rounded-md px-2.5 py-1 ${
                    statusFilter === status
                      ? 'bg-white/10 font-medium text-white'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onOpenRsvp}
              className="snappy-transition inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-emerald-400"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Add RSVP
            </button>
          </div>
        </div>

        {filteredAttendees.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
            <p className="text-sm font-medium text-zinc-200">No operators match those filters</p>
            <p className="mt-1 text-xs text-zinc-500">
              Try clearing your search or switching back to all statuses.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('All');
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
                  <th className="px-5 py-3 font-medium">Operator</th>
                  <th className="px-5 py-3 font-medium">Track</th>
                  <th className="px-5 py-3 font-medium">Source Channel</th>
                  <th className="px-5 py-3 font-medium">Referrals</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredAttendees.map((person) => (
                  <tr key={person.id} className="snappy-transition hover:bg-white/[0.02]">
                    <td className="px-5 py-3.5 font-mono text-zinc-500">{person.id}</td>
                    <td className="px-5 py-3.5">
                      <div className="font-medium text-white">{person.name}</div>
                      <div className="text-[11px] text-zinc-400">
                        {person.role} · {person.company}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[11px] text-zinc-300">
                        {trackLabelMap[person.track] || person.track}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-zinc-300">{person.channel}</td>
                    <td className="px-5 py-3.5 font-mono tabular-nums text-zinc-200">
                      +{person.referrals}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] ${
                          person.status === 'Checked-In'
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : person.status === 'Confirmed'
                            ? 'bg-white/10 text-zinc-200'
                            : 'bg-amber-500/15 text-amber-300'
                        }`}
                      >
                        {person.status === 'Waitlist' ? (
                          <Clock className="h-3 w-3" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3" />
                        )}
                        {person.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
