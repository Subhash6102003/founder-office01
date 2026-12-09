import { useState } from 'react';
import { CalendarPlus, Check, X } from 'lucide-react';
import { CHANNEL_ATTRIBUTION, TRACKS } from '../data/communityData';

export default function RsvpModal({ isOpen, onClose, onSubmitRsvp }) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [track, setTrack] = useState('ai-builders');
  const [channel, setChannel] = useState(CHANNEL_ATTRIBUTION[0].name);
  const [submittedEntry, setSubmittedEntry] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !company.trim()) return;

    const newEntry = {
      id: `GZ-${Math.floor(109 + Math.random() * 890)}`,
      name: name.trim(),
      role: role.trim() || 'Operator',
      company: company.trim(),
      track,
      channel,
      status: 'Confirmed',
      referrals: 0,
    };

    onSubmitRsvp(newEntry);
    setSubmittedEntry(newEntry);
  };

  const downloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//GuildZero//Community Engine//EN',
      'BEGIN:VEVENT',
      `UID:${submittedEntry?.id || 'guildzero'}@guildzero.local`,
      'DTSTAMP:20261209T160000Z',
      'DTSTART:20261219T130000Z',
      'DTEND:20261219T160000Z',
      'SUMMARY:GuildZero — AI Builders & Founders Roundtable',
      'DESCRIPTION:Curated 120-operator session. 48-hour show-up protocol active.',
      'LOCATION:Indiranagar, Bengaluru / Live Stream',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'guildzero-invite.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetAndClose = () => {
    setName('');
    setRole('');
    setCompany('');
    setSubmittedEntry(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#111114] p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-400">
              Live Pipeline Entry
            </p>
            <h3 id="rsvp-modal-title" className="mt-1 text-lg font-semibold text-white">
              {submittedEntry ? 'Seat Confirmed in Roster' : 'Request Curated Seat'}
            </h3>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="snappy-transition rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedEntry ? (
          <div className="mt-5 space-y-4">
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200">
              <div className="flex items-center gap-2 font-medium text-emerald-300">
                <Check className="h-4 w-4" />
                Added {submittedEntry.name} ({submittedEntry.id}) to the live roster.
              </div>
              <p className="mt-1.5 text-emerald-200/80">
                T-48h & T-24h show-up reminders armed. Download your calendar invite below.
              </p>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={downloadIcs}
                className="snappy-transition inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-xs font-medium text-zinc-950 hover:bg-emerald-400"
              >
                <CalendarPlus className="h-4 w-4" />
                Download .ICS Invite
              </button>
              <button
                type="button"
                onClick={resetAndClose}
                className="snappy-transition rounded-lg border border-white/15 px-4 py-2 text-xs text-zinc-200 hover:bg-white/10"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-xs">
            <div>
              <label className="mb-1 block text-zinc-400">Full Name *</label>
              <input
                required
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Priya Nair"
                className="w-full rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-white placeholder:text-zinc-600 focus:border-emerald-500/60 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-zinc-400">Role</label>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Founder's Office"
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-white placeholder:text-zinc-600 focus:border-emerald-500/60 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-zinc-400">Company / Project *</label>
                <input
                  required
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme AI"
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-white placeholder:text-zinc-600 focus:border-emerald-500/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-zinc-400">Track</label>
                <select
                  value={track}
                  onChange={(e) => setTrack(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-2.5 py-2 text-white focus:border-emerald-500/60 focus:outline-none"
                >
                  {TRACKS.filter((t) => t.id !== 'all').map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.shortLabel}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-zinc-400">Source Channel</label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-[#09090b] px-2.5 py-2 text-white focus:border-emerald-500/60 focus:outline-none"
                >
                  {CHANNEL_ATTRIBUTION.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="snappy-transition w-full rounded-lg bg-emerald-500 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
              >
                Confirm Seat & Arm Reminder
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
