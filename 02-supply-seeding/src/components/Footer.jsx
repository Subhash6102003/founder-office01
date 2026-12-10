import { ArrowUpRight, UserPlus } from 'lucide-react';

export default function Footer({ selectedCity, onOpenOnboard }) {
  return (
    <footer className="border-t border-[#D6CEC0] bg-[#F3EDE2]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        {/* Top Broadsheet Action Banner */}
        <div className="tactile-card mb-12 flex flex-col justify-between gap-6 rounded-2xl p-6 md:flex-row md:items-center md:p-8">
          <div className="max-w-lg">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#C2410C]">
              Field Operations Dispatch
            </p>
            <h3 className="font-editorial mt-1.5 text-2xl tracking-tight text-[#1C1917] sm:text-3xl">
              Scale <span className="italic">{selectedCity.label}</span> supply without blowing CAC.
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
              Every provider flows from intake to WhatsApp OCR verification, 48-hour shadow shifts,
              and weekly UPI payout tracking inside one unified studio.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#economics"
              className="snappy-transition inline-flex items-center gap-1.5 rounded-xl border border-[#D6CEC0] bg-[#FAF7F2] px-4 py-2.5 text-xs font-semibold text-[#1C1917] hover:bg-[#EFE7DA]"
            >
              Model Unit Economics
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onOpenOnboard}
              className="tactile-btn snappy-transition inline-flex items-center gap-2 rounded-xl border border-[#1C1917] bg-[#C2410C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9A3412]"
            >
              <UserPlus className="h-3.5 w-3.5" />
              Onboard Supplier
            </button>
          </div>
        </div>

        {/* Middle Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Left: Live City Dispatch Card */}
          <div className="md:col-span-5">
            <div className="rounded-2xl border border-[#D6CEC0] bg-[#FAF7F2] p-5">
              <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#1C1917]">
                    {selectedCity.label} Telemetry
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[#78716C]">LIVE PULSE</span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div>
                  <p className="text-[11px] text-[#78716C]">Active</p>
                  <p className="font-mono text-lg font-semibold tabular-nums text-[#1C1917]">
                    {selectedCity.activeSupply}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#78716C]">Utilization</p>
                  <p className="font-mono text-lg font-semibold tabular-nums text-[#C2410C]">
                    {selectedCity.utilization}%
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#78716C]">W8 Ret.</p>
                  <p className="font-mono text-lg font-semibold tabular-nums text-[#15803D]">
                    74%
                  </p>
                </div>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E7E0D5]">
                <div
                  className="h-full rounded-full bg-[#C2410C] transition-all duration-300"
                  style={{ width: `${selectedCity.utilization}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Numbered Editorial Index Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h4 className="border-b border-[#D6CEC0] pb-2 font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                01 / Chapters
              </h4>
              <ul className="mt-3 space-y-2.5 text-xs font-medium text-[#57534E]">
                <li>
                  <a href="#economics" className="snappy-transition hover:text-[#C2410C]">
                    Drop-Off Telemetry
                  </a>
                </li>
                <li>
                  <a href="#economics" className="snappy-transition hover:text-[#C2410C]">
                    Cohort Retention
                  </a>
                </li>
                <li>
                  <a href="#economics" className="snappy-transition hover:text-[#C2410C]">
                    Payback Simulator
                  </a>
                </li>
                <li>
                  <a href="#pipeline" className="snappy-transition hover:text-[#C2410C]">
                    Activation & CRM
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="border-b border-[#D6CEC0] pb-2 font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                02 / Systems
              </h4>
              <ul className="mt-3 space-y-2.5 text-xs font-medium text-[#57534E]">
                <li>WhatsApp OCR Bot</li>
                <li>48h Shadow Shifts</li>
                <li>Micro-Zone Lockers</li>
                <li>Weekly UPI Ledger</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className="border-b border-[#D6CEC0] pb-2 font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                03 / Colophon
              </h4>
              <ul className="mt-3 space-y-2.5 font-mono text-[11px] text-[#57534E]">
                <li>Newsreader + DM Sans</li>
                <li>IBM Plex Mono</li>
                <li>Cloudflare Pages</li>
                <li>Edition 02 / 05</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Press Mark */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D6CEC0] pt-7 sm:flex-row sm:items-end">
          <div className="flex items-baseline gap-3">
            <span className="font-editorial select-none text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
              Supply<span className="italic text-[#C2410C]">Pulse</span>
            </span>
            <span className="font-mono text-[11px] text-[#78716C]">VOL. II</span>
          </div>
          <p className="font-mono text-[11px] text-[#78716C]">
            Founder’s Office Proof-of-Work · Built for Marketplace Ops
          </p>
        </div>
      </div>
    </footer>
  );
}
