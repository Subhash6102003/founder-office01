import { useMemo, useState } from 'react';
import { ArrowUpRight, Calendar, Sparkles } from 'lucide-react';
import ShaderCanvas from './components/ShaderCanvas';
import AnalyticsSection from './components/AnalyticsSection';
import PipelineSection from './components/PipelineSection';
import RsvpModal from './components/RsvpModal';
import Footer from './components/Footer';
import { INITIAL_ATTENDEES, TRACKS } from './data/communityData';

export default function App() {
  const [selectedTrackId, setSelectedTrackId] = useState('all');
  const [attendees, setAttendees] = useState(INITIAL_ATTENDEES);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);

  const selectedTrack = useMemo(
    () => TRACKS.find((t) => t.id === selectedTrackId) || TRACKS[0],
    [selectedTrackId]
  );

  const handleAddRsvp = (newEntry) => {
    setAttendees((prev) => [newEntry, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa]">
      {/* Sticky Minimal Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-md">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/15 font-mono text-xs font-bold text-emerald-400">
              G0
            </span>
            <span className="text-sm font-semibold tracking-tight text-white">GuildZero</span>
            <span className="hidden rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline">
              FO-GTM-01
            </span>
          </a>

          <div className="flex items-center gap-6 text-xs text-zinc-400">
            <a href="#analytics" className="snappy-transition hidden hover:text-white sm:inline">
              Telemetry
            </a>
            <a href="#playbook" className="snappy-transition hidden hover:text-white sm:inline">
              Playbook
            </a>
            <a href="#roster" className="snappy-transition hidden hover:text-white sm:inline">
              Roster
            </a>
            <button
              type="button"
              onClick={() => setIsRsvpOpen(true)}
              className="snappy-transition inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-medium text-zinc-950 hover:bg-zinc-200"
            >
              Reserve Seat
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </nav>
      </header>

      <main>
        {/* Asymmetric Hero with Interactive Shader Canvas */}
        <section className="relative overflow-hidden border-b border-white/10">
          <ShaderCanvas />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111114]/90 px-3 py-1 text-xs text-zinc-300">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Cold-Start Community & Event Engine · Bengaluru</span>
                </div>

                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  120 Curated Operators.
                  <br />
                  <span className="text-zinc-400">Zero Ad Spend.</span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                  A unified 0-to-100 gathering engine combining{' '}
                  <strong className="font-medium text-zinc-200">AI Builders Demo Night</strong>,{' '}
                  <strong className="font-medium text-zinc-200">Ops & Founders Roundtable</strong>, and{' '}
                  <strong className="font-medium text-zinc-200">D2C Growth Guild</strong>—built to prove
                  top-of-funnel execution from scratch.
                </p>

                {/* Track Selector Pills */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {TRACKS.map((track) => {
                    const active = track.id === selectedTrackId;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setSelectedTrackId(track.id)}
                        className={`snappy-transition rounded-lg border px-3 py-1.5 text-xs ${
                          active
                            ? 'border-emerald-500/50 bg-emerald-500/15 font-medium text-emerald-300'
                            : 'border-white/10 bg-[#111114]/80 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                        }`}
                      >
                        {track.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* High-Gravity CTA Bento Card (cta.gallery style) */}
              <aside className="rounded-2xl border border-white/15 bg-[#111114]/95 p-5 shadow-2xl backdrop-blur-md lg:col-span-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-400">NEXT SESSION</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    86% Show-Up
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/10 py-4">
                  <div>
                    <p className="text-[11px] text-zinc-500">Target Seats</p>
                    <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-white">
                      {selectedTrack.targetSeats}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-500">Blended CAC</p>
                    <p className="mt-0.5 font-mono text-2xl font-semibold tabular-nums text-emerald-400">
                      ₹0
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsRsvpOpen(true)}
                  className="snappy-transition mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 hover:bg-emerald-400"
                >
                  <Calendar className="h-4 w-4" />
                  Join Curated Roster
                </button>
              </aside>
            </div>
          </div>
        </section>

        {/* Interactive Charts & Simulator */}
        <AnalyticsSection
          selectedTrack={selectedTrack}
          attendeeCount={102 + (attendees.length - INITIAL_ATTENDEES.length)}
        />

        {/* Playbook & Live Roster */}
        <PipelineSection
          attendees={attendees}
          selectedTrackId={selectedTrackId}
          onOpenRsvp={() => setIsRsvpOpen(true)}
        />
      </main>

      <Footer />

      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        onSubmitRsvp={handleAddRsvp}
      />
    </div>
  );
}
