import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Compass, Calendar, Headphones } from 'lucide-react';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function GifaataaSpotlight() {
  const magneticButtonRef = useMagnetic(0.2);

  return (
    <section className="border-b border-border/40 py-12 md:py-16 bg-muted/40">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border bg-card p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                UNESCO Intangible Cultural Heritage of Humanity (Dec 2025)
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
                Wolaita Sodo Welcomes the World to Gifaataa 2026
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-2xl">
                Celebrate Wolaita’s timeless New Year festival — a sacred institution of peace, celestial lunar calculation, rich Bacho culinary heritage, and ancestral unity in the City of Seven Gates.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  ref={magneticButtonRef}
                  to="/culture"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 gap-2"
                >
                  <Compass className="h-4 w-4" />
                  Explore Gifaataa Cultural Dossier
                </Link>
                <Link
                  to="/culture"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 shadow-sm gap-2"
                >
                  <Calendar className="h-4 w-4" />
                  2026 Festival Schedule & Guide
                </Link>
                <Link
                  to="/learn-wolaytta"
                  className="inline-flex items-center justify-center rounded-md text-sm font-semibold border border-[#0B4632]/40 bg-[#0B4632]/10 text-[#0B4632] dark:text-emerald-300 hover:bg-[#0B4632]/20 h-9 px-4 py-2 shadow-sm gap-2 transition-colors"
                >
                  <Headphones className="h-4 w-4 text-[#DDA10C]" />
                  Spoken Audio Lab
                </Link>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative rounded-xl overflow-hidden border border-border shadow-md aspect-video sm:aspect-[4/3] w-full">
                <img
                  src="/img/gifaataa-hero.jpg"
                  alt="Gifaataa Heritage Celebration"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-4">
                  <span className="text-xs font-semibold text-white">Dinguza Attire & Ancestral Dance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
