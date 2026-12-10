import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, UserPlus } from 'lucide-react';
import MeshCanvas from './components/MeshCanvas';
import UnitEconomicsSection from './components/UnitEconomicsSection';
import OnboardingPipeline from './components/OnboardingPipeline';
import OnboardModal from './components/OnboardModal';
import Footer from './components/Footer';
import { CITIES, INITIAL_PROVIDERS, ONBOARDING_STAGES } from './data/supplyData';

export default function App() {
  const [selectedCityId, setSelectedCityId] = useState('all');
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [isOnboardOpen, setIsOnboardOpen] = useState(false);

  const selectedCity = useMemo(
    () => CITIES.find((c) => c.id === selectedCityId) || CITIES[0],
    [selectedCityId]
  );

  const handleAdvanceStage = (id) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const idx = ONBOARDING_STAGES.indexOf(p.stage);
        if (idx === -1 || idx >= ONBOARDING_STAGES.length - 1) return p;
        const nextStage = ONBOARDING_STAGES[idx + 1];
        return {
          ...p,
          stage: nextStage,
          jobsWeek: nextStage === 'Active' ? 10 : p.jobsWeek,
        };
      })
    );
  };

  const handleAddProvider = (newProvider) => {
    setProviders((prev) => [newProvider, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa]">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-amber-500/40 bg-amber-500/15 font-mono text-xs font-bold text-amber-400">
              SP
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">SupplyPulse</span>
            <span className="hidden rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline">
              FO-OPS-02
            </span>
          </a>

          <div className="flex items-center gap-6 text-xs text-zinc-400">
            <a href="#economics" className="snappy-transition hidden hover:text-white sm:inline">
              Unit Economics
            </a>
            <a href="#pipeline" className="snappy-transition hidden hover:text-white sm:inline">
              7-Day Pipeline
            </a>
            <button
              type="button"
              onClick={() => setIsOnboardOpen(true)}
              className="snappy-transition inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
            >
              Onboard Supplier
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-white/10">
          <MeshCanvas />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114]/90 px-3 py-1 text-xs text-zinc-300">
                  <Layers className="h-3.5 w-3.5 text-amber-400" />
                  <span>Marketplace Supply-Seeding & Unit Economics Hub</span>
                </div>

                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  342 Active Providers.
                  <br />
                  <span className="text-zinc-400">2.9-Week CAC Payback.</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  A 7-day supply activation & unit-economics command hub built for{' '}
                  <strong className="font-medium text-zinc-200">hyperlocal marketplaces</strong> and{' '}
                  <strong className="font-medium text-zinc-200">quick-commerce ops</strong>—eliminating
                  KYC drop-offs and modeling contribution margin before scaling city budgets.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {CITIES.map((city) => {
                    const active = city.id === selectedCityId;
                    return (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => setSelectedCityId(city.id)}
                        className={`snappy-transition rounded-lg border px-3 py-1.5 text-xs ${
                          active
                            ? 'border-amber-500/50 bg-amber-500/15 font-medium text-amber-300'
                            : 'border-white/10 bg-[#111114]/80 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                        }`}
                      >
                        {city.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <aside className="rounded-2xl border border-white/15 bg-[#111114]/95 p-5 shadow-2xl backdrop-blur-md lg:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-400">{selectedCity.label.toUpperCase()}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-amber-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {selectedCity.utilization}% Utilized
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                  <div>
                    <p className="text-[11px] text-zinc-500">Active Supply</p>
                    <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-white">
                      {selectedCity.activeSupply}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500">Target Cap</p>
                    <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-amber-400">
                      {selectedCity.targetSupply}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOnboardOpen(true)}
                  className="snappy-transition mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-amber-400"
                >
                  <UserPlus className="h-4 w-4" />
                  Onboard New Supplier
                </button>
              </aside>
            </div>
          </div>
        </section>

        <UnitEconomicsSection selectedCity={selectedCity} />

        <OnboardingPipeline
          providers={providers}
          selectedCityId={selectedCityId}
          onAdvanceStage={handleAdvanceStage}
          onOpenOnboard={() => setIsOnboardOpen(true)}
        />
      </main>

      <Footer />

      <OnboardModal
        isOpen={isOnboardOpen}
        onClose={() => setIsOnboardOpen(false)}
        onAddProvider={handleAddProvider}
      />
    </div>
  );
}
