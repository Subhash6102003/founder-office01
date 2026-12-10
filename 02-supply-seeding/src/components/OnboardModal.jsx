import { useState } from 'react';
import { UserPlus, X } from 'lucide-react';
import { CHANNEL_UNIT_ECONOMICS, CITIES } from '../data/supplyData';

export default function OnboardModal({ isOpen, onClose, onAddProvider }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Express Housekeeping');
  const [city, setCity] = useState('bengaluru');
  const [channel, setChannel] = useState(CHANNEL_UNIT_ECONOMICS[0].channel);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddProvider({
      id: `SP-${Math.floor(408 + Math.random() * 590)}`,
      name: name.trim(),
      category,
      city,
      channel,
      stage: 'Applied',
      jobsWeek: 0,
      slaScore: 95,
    });
    setName('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboard-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#111114] p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-amber-400">
              7-Day Supply Intake
            </p>
            <h3 id="onboard-modal-title" className="mt-1 text-lg font-semibold text-white">
              Onboard New Supplier
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="snappy-transition rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-xs">
          <div>
            <label className="mb-1 block text-zinc-400">Provider Full Name *</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Manoj Patil"
              className="w-full rounded-lg border border-white/10 bg-[#09090b] px-3 py-2 text-white placeholder:text-zinc-600 focus:border-amber-500/60 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-zinc-400">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#09090b] px-2.5 py-2 text-white focus:border-amber-500/60 focus:outline-none"
              >
                <option value="Express Housekeeping">Express Housekeeping</option>
                <option value="Home Deep-Clean">Home Deep-Clean</option>
                <option value="Appliance Repair">Appliance Repair</option>
                <option value="EV Last-Mile">EV Last-Mile</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-zinc-400">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-[#09090b] px-2.5 py-2 text-white focus:border-amber-500/60 focus:outline-none"
              >
                {CITIES.filter((c) => c.id !== 'all').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-zinc-400">Acquisition Channel</label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#09090b] px-2.5 py-2 text-white focus:border-amber-500/60 focus:outline-none"
            >
              {CHANNEL_UNIT_ECONOMICS.map((c) => (
                <option key={c.channel} value={c.channel}>
                  {c.channel} (₹{c.cac} CAC)
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="snappy-transition mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
          >
            <UserPlus className="h-4 w-4" />
            Add to Applied Queue
          </button>
        </form>
      </div>
    </div>
  );
}
