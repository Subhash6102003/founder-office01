import { useState } from 'react';
import {
  ArrowRight,
  CheckSquare,
  MessageSquare,
  Phone,
  Send,
  Square,
  X,
} from 'lucide-react';
import { CITIES, ONBOARDING_STAGES } from '../data/supplyData';

const DOC_LABELS = [
  { key: 'aadhaar', label: 'Aadhaar OCR' },
  { key: 'pan', label: 'PAN Card' },
  { key: 'bankUpi', label: 'Bank / UPI' },
  { key: 'policeVerify', label: 'Background Check' },
];

export default function ProviderCrmDrawer({
  provider,
  onClose,
  onToggleDoc,
  onAdvanceStage,
  onAddNote,
}) {
  const [noteText, setNoteText] = useState('');
  const [noteType, setNoteType] = useState('WhatsApp');

  if (!provider) return null;

  const cityLabel = CITIES.find((c) => c.id === provider.city)?.label || provider.city;
  const stageIdx = ONBOARDING_STAGES.indexOf(provider.stage);
  const isFinal = stageIdx === ONBOARDING_STAGES.length - 1;
  const completedDocs = DOC_LABELS.filter((d) => provider.kycDocs?.[d.key]).length;

  const handleSubmitNote = (e) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    onAddNote(provider.id, {
      time: 'Just now',
      type: noteType,
      text: noteText.trim(),
    });
    setNoteText('');
  };

  const triggerQuickAction = (type, text) => {
    onAddNote(provider.id, {
      time: 'Just now',
      type,
      text,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/35 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`CRM record for ${provider.name}`}
    >
      <div className="flex h-full w-full max-w-lg flex-col border-l border-[#E7E0D5] bg-[#FAF7F2] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-start justify-between border-b border-[#E7E0D5] bg-[#FFFFFF] px-6 py-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#78716C]">{provider.id}</span>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                  isFinal
                    ? 'bg-[#15803D]/12 text-[#15803D]'
                    : 'bg-[#C2410C]/12 text-[#C2410C]'
                }`}
              >
                {provider.stage}
              </span>
            </div>
            <h3 className="font-editorial mt-1 text-2xl text-[#1C1917]">{provider.name}</h3>
            <p className="text-xs text-[#57534E]">
              {provider.category} · {cityLabel} ({provider.zone})
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CRM drawer"
            className="snappy-transition rounded-lg p-1.5 text-[#78716C] hover:bg-[#F3EDE2] hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable CRM Body */}
        <div className="flex-1 space-y-5 overflow-y-auto p-6">
          {/* Contact & Payout Snapshot */}
          <div className="grid grid-cols-3 gap-3">
            <div className="tactile-card rounded-xl p-3">
              <p className="text-[11px] text-[#78716C]">Phone</p>
              <p className="mt-1 flex items-center gap-1 font-mono text-xs font-medium text-[#1C1917]">
                <Phone className="h-3 w-3 text-[#C2410C]" />
                {provider.phone}
              </p>
            </div>
            <div className="tactile-card rounded-xl p-3">
              <p className="text-[11px] text-[#78716C]">SLA Score</p>
              <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#1C1917]">
                {provider.slaScore}%
              </p>
            </div>
            <div className="tactile-card rounded-xl p-3">
              <p className="text-[11px] text-[#78716C]">Weekly Payout</p>
              <p className="mt-1 font-mono text-sm font-semibold tabular-nums text-[#15803D]">
                ₹{(provider.weeklyEarnings || 0).toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* KYC & Verification Checklist */}
          <div className="tactile-card rounded-xl p-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
                KYC & Kit Checklist
              </h4>
              <span className="font-mono text-xs tabular-nums text-[#C2410C]">
                {completedDocs} / {DOC_LABELS.length} Verified
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {DOC_LABELS.map((doc) => {
                const checked = Boolean(provider.kycDocs?.[doc.key]);
                return (
                  <button
                    key={doc.key}
                    type="button"
                    onClick={() => onToggleDoc(provider.id, doc.key)}
                    className={`snappy-transition flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs ${
                      checked
                        ? 'border-[#15803D]/30 bg-[#15803D]/8 text-[#1C1917]'
                        : 'border-[#E7E0D5] bg-[#FAF7F2] text-[#78716C] hover:border-[#D6CEC0]'
                    }`}
                  >
                    {checked ? (
                      <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#15803D]" />
                    ) : (
                      <Square className="h-3.5 w-3.5 shrink-0 text-[#A8A29E]" />
                    )}
                    <span className="font-medium">{doc.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#E7E0D5] pt-2.5 text-xs">
              <span className="text-[#78716C]">Kit / Locker Status:</span>
              <span className="font-mono font-medium text-[#1C1917]">{provider.kitStatus}</span>
            </div>
          </div>

          {/* Quick CRM Actions */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() =>
                triggerQuickAction('WhatsApp', 'Sent automated WhatsApp KYC / Shadow-Shift nudge.')
              }
              className="snappy-transition inline-flex items-center gap-1.5 rounded-lg border border-[#E7E0D5] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:border-[#C2410C]/40 hover:text-[#C2410C]"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Send WhatsApp Nudge
            </button>
            {!isFinal && (
              <button
                type="button"
                onClick={() => onAdvanceStage(provider.id)}
                className="snappy-transition inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#9A3412]"
              >
                Advance to {ONBOARDING_STAGES[stageIdx + 1]}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* CRM Activity Log + Add Note */}
          <div className="tactile-card rounded-xl p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              CRM Activity Timeline
            </h4>

            <form onSubmit={handleSubmitNote} className="mt-3 flex gap-2">
              <select
                value={noteType}
                onChange={(e) => setNoteType(e.target.value)}
                className="rounded-lg border border-[#E7E0D5] bg-[#FAF7F2] px-2 py-1.5 text-xs text-[#1C1917] focus:border-[#C2410C] focus:outline-none"
              >
                <option value="WhatsApp">WhatsApp</option>
                <option value="Call">Call</option>
                <option value="Ops Note">Ops Note</option>
              </select>
              <input
                type="text"
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                placeholder="Log call outcome or verification note..."
                className="flex-1 rounded-lg border border-[#E7E0D5] bg-[#FAF7F2] px-3 py-1.5 text-xs text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C2410C] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Add CRM note"
                className="snappy-transition inline-flex items-center justify-center rounded-lg bg-[#1C1917] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#44403C]"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>

            <div className="mt-4 space-y-3 border-l-2 border-[#E7E0D5] pl-3.5">
              {(provider.notes || []).map((note, idx) => (
                <div key={idx} className="text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase text-[#C2410C]">
                      {note.type}
                    </span>
                    <span className="font-mono text-[10px] text-[#78716C]">{note.time}</span>
                  </div>
                  <p className="mt-0.5 text-[#1C1917]">{note.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
