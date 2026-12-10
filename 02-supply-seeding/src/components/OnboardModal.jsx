import { useState } from 'react';
import { UserPlus, X } from 'lucide-react';
import { CHANNEL_UNIT_ECONOMICS, CITIES } from '../data/supplyData';

export default function OnboardModal({ isOpen, onClose, onAddProvider }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zone, setZone] = useState('');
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
      phone: phone.trim() || '+91 98000 12345',
      category,
      city,
      zone: zone.trim() || 'Central Zone',
      channel,
      stage: 'Applied',
      jobsWeek: 0,
      weeklyEarnings: 0,
      slaScore: 95,
      kitStatus: 'Not Assigned',
      kycDocs: { aadhaar: true, pan: false, bankUpi: false, policeVerify: false },
      notes: [
        {
          time: 'Just now',
          type: 'System',
          text: `Onboarded via ${channel}. Automated WhatsApp KYC link dispatched.`,
        },
      ],
    });
    setName('');
    setPhone('');
    setZone('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboard-modal-title"
    >
      <div className="tactile-card w-full max-w-md rounded-2xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#C2410C]">
              7-Day Supply Intake
            </p>
            <h3 id="onboard-modal-title" className="font-editorial mt-1 text-2xl text-[#1C1917]">
              Onboard New Supplier
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="snappy-transition rounded-lg p-1.5 text-[#78716C] hover:bg-[#F3EDE2] hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-xs">
          <div>
            <label className="mb-1 block font-medium text-[#57534E]">Provider Full Name *</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Manoj Patil"
              className="w-full rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-3 py-2 text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C2410C] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-medium text-[#57534E]">WhatsApp Phone</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98450 00000"
                className="w-full rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-3 py-2 text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C2410C] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block font-medium text-[#57534E]">Micro-Zone / Pin</label>
              <input
                type="text"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                placeholder="HSR · 560102"
                className="w-full rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-3 py-2 text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C2410C] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-medium text-[#57534E]">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-2.5 py-2 text-[#1C1917] focus:border-[#C2410C] focus:outline-none"
              >
                <option value="Express Housekeeping">Express Housekeeping</option>
                <option value="Home Deep-Clean">Home Deep-Clean</option>
                <option value="Appliance Repair">Appliance Repair</option>
                <option value="EV Last-Mile">EV Last-Mile</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-medium text-[#57534E]">City</label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-2.5 py-2 text-[#1C1917] focus:border-[#C2410C] focus:outline-none"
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
            <label className="mb-1 block font-medium text-[#57534E]">Acquisition Channel</label>
            <select
              value={channel}
              onChange={(e) => setChannel(e.target.value)}
              className="w-full rounded-xl border border-[#E7E0D5] bg-[#FAF7F2] px-2.5 py-2 text-[#1C1917] focus:border-[#C2410C] focus:outline-none"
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
            className="snappy-transition mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#C2410C] py-2.5 text-xs font-semibold text-white hover:bg-[#9A3412]"
          >
            <UserPlus className="h-4 w-4" />
            Create CRM Record & Add to Queue
          </button>
        </form>
      </div>
    </div>
  );
}
