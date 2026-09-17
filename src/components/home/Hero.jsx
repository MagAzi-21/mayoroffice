import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Users, CheckCircle2 } from 'lucide-react';
import BorderBeam from '../ui/BorderBeam';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function Hero() {
  const primaryMagneticRef = useMagnetic(0.25);
  const secondaryMagneticRef = useMagnetic(0.2);

  return (
    <section className="relative border-b border-border/40 bg-gradient-to-b from-background to-muted/20 overflow-hidden">
      {/* Ambient Floating Gradient Blobs (blur-3xl, low opacity, GPU-accelerated) */}
      <div
        id="ambient-blob-1"
        aria-hidden="true"
        className="absolute -top-16 -left-16 w-80 h-80 rounded-full bg-emerald-600/15 blur-3xl pointer-events-none z-0 animate-blob-1"
      />
      <div
        id="ambient-blob-2"
        aria-hidden="true"
        className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl pointer-events-none z-0 animate-blob-2"
      />
      <div
        id="ambient-blob-3"
        aria-hidden="true"
        className="absolute -bottom-20 left-1/4 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none z-0 animate-blob-3"
      />

      <div className="container relative z-10 px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Left Hero Content */}
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            {/* Announcement Badge */}
            <div className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80 gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span>AMALI 2026 Fellow</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground">The City of Seven Gates</span>
              <ArrowRight className="h-3 w-3 text-muted-foreground" />
            </div>

            {/* Main Heading with continuous shimmer */}
            <h1 className="animate-text-shimmer text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:leading-[1.1]">
              Building a Resilient, Inclusive & Prosperous{' '}
              <span className="underline decoration-border decoration-2 underline-offset-8">
                Wolaita Sodo
              </span>
            </h1>

            {/* Lead Paragraph */}
            <p className="max-w-[650px] text-base text-muted-foreground sm:text-lg md:text-xl font-normal leading-relaxed">
              Official executive leadership portal of{' '}
              <strong className="font-semibold text-foreground">Mayor Etagegn Hailemariam Sisay</strong>.
              Transforming our regional metropolis through accountable public governance, green climate resilience at Mount Damota, and modern corridor infrastructure.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                ref={primaryMagneticRef}
                to="/vision"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-5 py-2 shadow gap-2"
              >
                <Compass className="h-4 w-4" />
                Explore 2026 Strategic Plan
              </Link>
              <Link
                ref={secondaryMagneticRef}
                to="/citizen-hub"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-5 py-2 shadow-sm gap-2"
              >
                <Users className="h-4 w-4" />
                Citizen Services & Feedback
              </Link>
            </div>

            {/* Trust / Fact Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs text-muted-foreground border-t border-border/40 w-full mt-4">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
                South Ethiopia Regional State
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
                510,000+ Citizens
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-foreground" />
                7 Arterial Corridors
              </span>
            </div>
          </div>

          {/* Right Hero Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="border-beam-container w-full max-w-md rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden relative">
              <BorderBeam />

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted z-10">
                <img
                  src="/img/team-1.jpg"
                  alt="Mayor Etagegn Hailemariam Sisay"
                  className="h-full w-full object-cover object-top transition-all duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <span className="inline-flex items-center rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-[11px] font-medium backdrop-blur mb-1.5">
                    Mayoral Profile
                  </span>
                  <h3 className="text-xl font-bold tracking-tight">Mayor Etagegn Hailemariam Sisay</h3>
                  <p className="text-xs text-zinc-300 font-medium mt-0.5">
                    Mayor of Wolaita Sodo City Administration
                  </p>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    AMALI Fellow 2026 • M.A. Socio-Economic Development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
