export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070709]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/15 font-mono text-xs font-bold text-amber-400">
                SP
              </span>
              <span className="text-sm font-semibold tracking-tight text-white">SupplyPulse</span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-zinc-400">
              Proof-of-work Project 02 for Marketplace & Quick-Commerce Founder’s Office Ops.
              Built to cut Day-7 onboarding drop-offs and prove CAC payback discipline.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-3 py-1 text-[11px] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              3 Micro-Cities · 74% W8 Retention Active
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Models</h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#economics" className="snappy-transition hover:text-white">
                  Drop-Off Telemetry
                </a>
              </li>
              <li>
                <a href="#economics" className="snappy-transition hover:text-white">
                  Cohort Retention
                </a>
              </li>
              <li>
                <a href="#economics" className="snappy-transition hover:text-white">
                  Payback Simulator
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Ops</h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#pipeline" className="snappy-transition hover:text-white">
                  7-Day Pipeline
                </a>
              </li>
              <li>WhatsApp KYC Bot</li>
              <li>48h Shadow Shifts</li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Deploy Stack
            </h4>
            <ul className="mt-3 space-y-2 font-mono text-[11px] text-zinc-400">
              <li>Host: Cloudflare Pages (Free)</li>
              <li>Charts: Recharts SVG + Tabular</li>
              <li>Motion: 180ms cubic-bezier</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <span className="select-none font-mono text-4xl font-bold tracking-tighter text-white/10 sm:text-6xl">
              SUPPLYPULSE
            </span>
            <p className="font-mono text-[11px] text-zinc-500">
              Founder’s Office Portfolio · Project 02 / 05
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
