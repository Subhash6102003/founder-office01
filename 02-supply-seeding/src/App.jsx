import { useMemo, useState } from 'react';
import { ArrowUpRight, Layers, UserPlus } from 'lucide-react';
import MeshCanvas from './components/MeshCanvas';
import UnitEconomicsSection from './components/UnitEconomicsSection';
import OnboardingPipeline from './components/OnboardingPipeline';
import OnboardModal from './components/OnboardModal';
import ProviderCrmDrawer from './components/ProviderCrmDrawer';
import Footer from './components/Footer';
import { CITIES, INITIAL_PROVIDERS, ONBOARDING_STAGES } from './data/supplyData';

export default function App() {
  const [selectedCityId, setSelectedCityId] = useState('all');
  const [providers, setProviders] = useState(INITIAL_PROVIDERS);
  const [isOnboardOpen, setIsOnboardOpen] = useState(false);
  const [selectedProviderId, setSelectedProviderId] = useState(null);

  const selectedCity = useMemo(
    () => CITIES.find((c) => c.id === selectedCityId) || CITIES[0],
    [selectedCityId]
  );

  const selectedProvider = useMemo(
    () => providers.find((p) => p.id === selectedProviderId) || null,
    [providers, selectedProviderId]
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
          weeklyEarnings: nextStage === 'Active' ? 4990 : p.weeklyEarnings,
          notes: [
            {
              time: 'Just now',
              type: 'Stage',
              text: `Promoted from ${p.stage} → ${nextStage}.`,
            },
            ...(p.notes || []),
          ],
        };
      })
    );
  };

  const handleToggleDoc = (id, docKey) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          kycDocs: {
            ...(p.kycDocs || {}),
            [docKey]: !p.kycDocs?.[docKey],
          },
        };
      })
    );
  };

  const handleAddNote = (id, note) => {
    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        return {
          ...p,
          notes: [note, ...(p.notes || [])],
        };
      })
    );
  };

  const handleAddProvider = (newProvider) => {
    setProviders((prev) => [newProvider, ...prev]);
    setSelectedProviderId(newProvider.id);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917]">
      {/* Editorial Two-Tier Masthead Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#D6CEC0] bg-[#FAF7F2]/92 backdrop-blur-md">
        {/* Top Dispatch Strip */}
        <div className="hidden border-b border-[#E7E0D5] bg-[#F3EDE2]/75 sm:block">
          <div className="mx-auto flex h-7 max-w-6xl items-center justify-between px-6 font-mono text-[10px] tracking-wider text-[#57534E]">
            <span>EDITION NO. 02 · MARKETPLACE SUPPLY & CRM STUDIO</span>
            <span className="flex items-center gap-3 tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-[#15803D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#15803D]" />
                {selectedCity.activeSupply} ACTIVE IN {selectedCity.label.toUpperCase()}
              </span>
              <span className="text-[#D6CEC0]">|</span>
              <span>{selectedCity.utilization}% UTILIZATION</span>
            </span>
          </div>
        </div>

        {/* Main Masthead Row */}
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="group flex items-baseline gap-2">
            <span className="font-editorial text-2xl font-semibold tracking-tight text-[#1C1917]">
              Supply<span className="italic text-[#C2410C]">Pulse</span>
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-widest text-[#78716C] md:inline">
              / Field Ops
            </span>
          </a>

          {/* Tactile Chapter Rail */}
          <div className="hidden items-center gap-1 rounded-xl border border-[#E7E0D5] bg-[#FFFFFF] p-1 shadow-2xs md:flex">
            <a
              href="#economics"
              className="snappy-transition rounded-lg px-3 py-1.5 text-xs font-medium text-[#57534E] hover:bg-[#FAF7F2] hover:text-[#1C1917]"
            >
              <span className="mr-1.5 font-mono text-[10px] text-[#C2410C]">01</span>
              Telemetry & Payback
            </a>
            <a
              href="#pipeline"
              className="snappy-transition rounded-lg px-3 py-1.5 text-xs font-medium text-[#57534E] hover:bg-[#FAF7F2] hover:text-[#1C1917]"
            >
              <span className="mr-1.5 font-mono text-[10px] text-[#C2410C]">02</span>
              Onboarding & CRM
            </a>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#pipeline"
              className="snappy-transition hidden rounded-xl border border-[#E7E0D5] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#1C1917] hover:border-[#D6CEC0] hover:bg-[#F3EDE2] sm:inline-flex"
            >
              CRM Ledger ({providers.length})
            </a>
            <button
              type="button"
              onClick={() => setIsOnboardOpen(true)}
              className="tactile-btn snappy-transition inline-flex items-center gap-1.5 rounded-xl border border-[#1C1917] bg-[#C2410C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#9A3412]"
            >
              Onboard Supplier
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden border-b border-[#E7E0D5] bg-[#FAF7F2]">
          <MeshCanvas />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="tactile-card inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-medium text-[#57534E]">
                  <Layers className="h-3.5 w-3.5 text-[#C2410C]" />
                  <span>Marketplace Supply-Seeding · End-to-End Onboarding & CRM</span>
                </div>

                <h1 className="font-editorial mt-5 text-5xl leading-[1.04] tracking-tight text-[#1C1917] sm:text-6xl">
                  342 Active Providers.
                  <br />
                  <span className="italic text-[#78716C]">2.9-Week CAC Payback.</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#57534E] sm:text-base">
                  A tactile studio workbench for{' '}
                  <strong className="font-semibold text-[#1C1917]">hyperlocal marketplaces</strong>—connecting
                  7-day field intake, WhatsApp KYC verification, unit-economics modeling, and live
                  provider CRM in one calm editorial canvas.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {CITIES.map((city) => {
                    const active = city.id === selectedCityId;
                    return (
                      <button
                        key={city.id}
                        type="button"
                        onClick={() => setSelectedCityId(city.id)}
                        className={`snappy-transition rounded-xl border px-3.5 py-1.5 text-xs font-medium ${
                          active
                            ? 'border-[#C2410C] bg-[#C2410C] text-white shadow-xs'
                            : 'border-[#E7E0D5] bg-[#FFFFFF] text-[#57534E] hover:border-[#D6CEC0] hover:text-[#1C1917]'
                        }`}
                      >
                        {city.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <aside className="tactile-card rounded-2xl p-6 lg:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-medium text-[#78716C]">
                    {selectedCity.label.toUpperCase()}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono font-medium text-[#15803D]">
                    <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                    {selectedCity.utilization}% Utilized
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[#E7E0D5] py-4">
                  <div>
                    <p className="text-[11px] text-[#78716C]">Active Supply</p>
                    <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-[#1C1917]">
                      {selectedCity.activeSupply}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#78716C]">Target Cap</p>
                    <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-[#C2410C]">
                      {selectedCity.targetSupply}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOnboardOpen(true)}
                  className="tactile-btn snappy-transition mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#1C1917] bg-[#C2410C] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#9A3412]"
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
          onSelectProvider={(id) => setSelectedProviderId(id)}
        />
      </main>

      <Footer selectedCity={selectedCity} onOpenOnboard={() => setIsOnboardOpen(true)} />

      <OnboardModal
        isOpen={isOnboardOpen}
        onClose={() => setIsOnboardOpen(false)}
        onAddProvider={handleAddProvider}
      />

      <ProviderCrmDrawer
        provider={selectedProvider}
        onClose={() => setSelectedProviderId(null)}
        onToggleDoc={handleToggleDoc}
        onAdvanceStage={handleAdvanceStage}
        onAddNote={handleAddNote}
      />
    </div>
  );
}
