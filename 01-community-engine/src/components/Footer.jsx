export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070709]">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/15 font-mono text-xs font-bold text-emerald-400">
                G0
              </span>
              <span className="text-sm font-semibold tracking-tight text-white">GuildZero</span>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-zinc-400">
              Proof-of-work Project 01 for Founder’s Office GTM & Community Ops. Built to turn cold
              outreach into full, high-signal rooms at ₹0 paid CAC.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114] px-3 py-1 text-[11px] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All acquisition & reminder systems operational
            </div>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Engine</h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#analytics" className="snappy-transition hover:text-white">
                  Channel Attribution
                </a>
              </li>
              <li>
                <a href="#analytics" className="snappy-transition hover:text-white">
                  Capacity Simulator
                </a>
              </li>
              <li>
                <a href="#roster" className="snappy-transition hover:text-white">
                  Curated Roster
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1 md:col-span-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Tracks</h4>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>AI Builders Night</li>
              <li>Ops Roundtable</li>
              <li>D2C Growth Guild</li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
              Deploy Stack
            </h4>
            <ul className="mt-3 space-y-2 font-mono text-[11px] text-zinc-400">
              <li>Frontend: Cloudflare Pages (Free)</li>
              <li>Edge API: CF Workers + D1 (Optional)</li>
              <li>Motion: 180ms cubic-bezier</li>
            </ul>
          </div>
        </div>

        {/* Heron AI style oversized architectural wordmark */}
        <div className="mt-14 border-t border-white/10 pt-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <span className="select-none font-mono text-4xl font-bold tracking-tighter text-white/10 sm:text-6xl">
              GUILDZERO
            </span>
            <p className="font-mono text-[11px] text-zinc-500">
              Founder’s Office Portfolio · Project 01 / 05
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
