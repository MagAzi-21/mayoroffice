import React from 'react';
import { Link } from 'react-router-dom';
import { Route, Sprout, Laptop, GraduationCap, HeartHandshake, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function StrategicPillars() {
  const containerRef = useScrollReveal({
    selector: '.pillar-card',
    distance: 30,
    stagger: 0.1,
  });

  return (
    <section ref={containerRef} className="border-b border-border/40 py-16 md:py-24 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center mb-12">
          <span className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
            2026 Strategic Agenda
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Five Transformative Pillars of Leadership
          </h2>
          <p className="max-w-[700px] text-muted-foreground text-sm sm:text-base leading-relaxed">
            Our city-wide blueprint under Mayor Etagegn Hailemariam Sisay targets sustainable development, socio-economic modernization, and green municipal excellence.
          </p>
        </div>

        {/* 5 Pillar Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Pillar 1 */}
          <div className="pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm flex flex-col justify-between p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                  <Route className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-muted-foreground font-mono">01</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                Seven Gates Arteries & Corridors
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Upgrading the 7 arterial corridors linking Wolaita Sodo with regional zones. Expanding asphalt and cobblestone corridors with modern stormwater drainage.
              </p>
            </div>
            <div className="pt-6 mt-auto border-t border-border/40">
              <Link
                to="/vision#pillar1"
                className="inline-flex items-center text-sm font-medium text-foreground hover:underline gap-1"
              >
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm flex flex-col justify-between p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                  <Sprout className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-muted-foreground font-mono">02</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                Damota Green Eco-Shield
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Protecting the Mount Damota watershed through high-gravity potable water systems, comprehensive afforestation, and climate-adaptive urban drainage.
              </p>
            </div>
            <div className="pt-6 mt-auto border-t border-border/40">
              <Link
                to="/vision#pillar2"
                className="inline-flex items-center text-sm font-medium text-foreground hover:underline gap-1"
              >
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm flex flex-col justify-between p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                  <Laptop className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-muted-foreground font-mono">03</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                Digital Civic Delivery
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Digitizing trade licensing, municipal property registries, and revenue collection. Ensuring zero tolerance for corruption with open civic oversight.
              </p>
            </div>
            <div className="pt-6 mt-auto border-t border-border/40">
              <Link
                to="/vision#pillar3"
                className="inline-flex items-center text-sm font-medium text-foreground hover:underline gap-1"
              >
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm flex flex-col justify-between p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-muted-foreground font-mono">04</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                Youth Innovation & Tech Hubs
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Partnering with Wolaita Sodo University to create digital incubation centers, micro-lending programs, and technical apprentice schemes across all sub-cities.
              </p>
            </div>
            <div className="pt-6 mt-auto border-t border-border/40">
              <Link
                to="/vision#pillar4"
                className="inline-flex items-center text-sm font-medium text-foreground hover:underline gap-1"
              >
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Pillar 5 */}
          <div className="pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm flex flex-col justify-between p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1 sm:col-span-2 lg:col-span-2">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <span className="text-xs font-bold text-muted-foreground font-mono">05</span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground mb-2">
                Women’s Economic Empowerment Fund
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Delivering subsidized marketplace stalls for women traders, revolving micro-capital grants, and expanding maternal-child health coverage in municipal health centers.
              </p>
            </div>
            <div className="pt-6 mt-auto border-t border-border/40">
              <Link
                to="/vision#pillar5"
                className="inline-flex items-center text-sm font-medium text-foreground hover:underline gap-1"
              >
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
