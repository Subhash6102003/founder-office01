export default function Footer() {
  return (
    <footer className="border-t border-[#E7E0D5] bg-[#F3EDE2]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#C2410C]/30 bg-[#FFFFFF] font-mono text-xs font-bold text-[#C2410C] shadow-xs">
                SP
              </span>
              <span className="font-editorial text-xl tracking-tight text-[#1C1917]">SupplyPulse</span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#57534E]">
              Warm Editorial + Tactile Studio edition. Complete end-to-end marketplace supply
              onboarding, KYC verification, unit-economics modeling, and provider CRM.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#E7E0D5] bg-[#FFFFFF] px-3 py-1 text-[11px] font-medium text-[#1C1917]">
              <span className="h-2 w-2 rounded-full bg-[#15803D]" />
              3 Micro-Cities · CRM & Onboarding Active
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">Models</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#57534E]">
              <li>
                <a href="#economics" className="snappy-transition hover:text-[#1C1917]">
                  Drop-Off Telemetry
                </a>
              </li>
              <li>
                <a href="#economics" className="snappy-transition hover:text-[#1C1917]">
                  Cohort Retention
                </a>
              </li>
              <li>
                <a href="#economics" className="snappy-transition hover:text-[#1C1917]">
                  Payback Simulator
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">CRM Ops</h4>
            <ul className="mt-3 space-y-2 text-xs text-[#57534E]">
              <li>
                <a href="#pipeline" className="snappy-transition hover:text-[#1C1917]">
                  7-Day Pipeline
                </a>
              </li>
              <li>KYC OCR Checklist</li>
              <li>WhatsApp Nudge Log</li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
              Studio Stack
            </h4>
            <ul className="mt-3 space-y-2 font-mono text-[11px] text-[#57534E]">
              <li>Type: Instrument Serif + Inter</li>
              <li>Surface: Warm Paper #FAF7F2</li>
              <li>Host: Cloudflare Pages (Free)</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-[#E7E0D5] pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <span className="font-editorial select-none text-5xl tracking-tight text-[#1C1917]/15 sm:text-7xl">
              SupplyPulse
            </span>
            <p className="font-mono text-[11px] text-[#78716C]">
              Founder’s Office Portfolio · Project 02 / 05
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
