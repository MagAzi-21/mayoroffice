import React from 'react';
import {
  Award,
  Crown,
  Mountain,
  Shield,
  Route,
  Landmark,
  Cpu,
  PhoneCall,
  HeartHandshake,
  Leaf,
  CheckCircle2,
  Map,
} from 'lucide-react';

export default function Marquee() {
  return (
    <section className="border-b border-border/40 py-5 bg-muted/30 overflow-hidden relative" aria-label="Civic Priorities Marquee">
      <div className="marquee-mask relative w-full overflow-hidden pause-hover flex flex-col gap-3">
        {/* Row 1: Moving Left */}
        <div className="animate-marquee-left flex items-center gap-6 text-xs sm:text-sm font-semibold tracking-wide text-foreground">
          <div className="flex items-center gap-6 shrink-0">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Award className="h-3.5 w-3.5 text-primary" /> UNESCO 2025 Inscribed Heritage (Gifaataa)
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Crown className="h-3.5 w-3.5 text-accent" /> AMALI 2026 Mayoral Leadership Cohort
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Mountain className="h-3.5 w-3.5 text-primary" /> Mount Damota Green Legacy Corridor
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Shield className="h-3.5 w-3.5 text-accent" /> The City of Seven Gates
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Route className="h-3.5 w-3.5 text-primary" /> 84+ km Modern Asphalt Arterials
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Landmark className="h-3.5 w-3.5 text-accent" /> South Ethiopia Regional Administrative Hub
            </span>
          </div>
          {/* Row 1 Duplicate for seamless infinite loop */}
          <div className="flex items-center gap-6 shrink-0" aria-hidden="true">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Award className="h-3.5 w-3.5 text-primary" /> UNESCO 2025 Inscribed Heritage (Gifaataa)
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Crown className="h-3.5 w-3.5 text-accent" /> AMALI 2026 Mayoral Leadership Cohort
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Mountain className="h-3.5 w-3.5 text-primary" /> Mount Damota Green Legacy Corridor
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Shield className="h-3.5 w-3.5 text-accent" /> The City of Seven Gates
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Route className="h-3.5 w-3.5 text-primary" /> 84+ km Modern Asphalt Arterials
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border bg-background shadow-xs">
              <Landmark className="h-3.5 w-3.5 text-accent" /> South Ethiopia Regional Administrative Hub
            </span>
          </div>
        </div>

        {/* Row 2: Moving Right */}
        <div className="animate-marquee-right flex items-center gap-6 text-xs sm:text-sm font-medium tracking-wide text-muted-foreground">
          <div className="flex items-center gap-6 shrink-0">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <Cpu className="h-3.5 w-3.5 text-accent" /> Youth Digital Innovation Hubs
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <PhoneCall className="h-3.5 w-3.5 text-primary" /> 24/7 Citizen Emergency Hotline 981
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <HeartHandshake className="h-3.5 w-3.5 text-accent" /> Women & Youth Entrepreneurship Fund
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <Leaf className="h-3.5 w-3.5 text-primary" /> 1.2M Indigenous Seedlings Planted
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent" /> 100% Audited Municipal Transparency
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <Map className="h-3.5 w-3.5 text-primary" /> Urban Land & Modern Cadastre
            </span>
          </div>
          {/* Row 2 Duplicate for seamless infinite loop */}
          <div className="flex items-center gap-6 shrink-0" aria-hidden="true">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <Cpu className="h-3.5 w-3.5 text-accent" /> Youth Digital Innovation Hubs
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <PhoneCall className="h-3.5 w-3.5 text-primary" /> 24/7 Citizen Emergency Hotline 981
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <HeartHandshake className="h-3.5 w-3.5 text-accent" /> Women & Youth Entrepreneurship Fund
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <Leaf className="h-3.5 w-3.5 text-primary" /> 1.2M Indigenous Seedlings Planted
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-accent" /> 100% Audited Municipal Transparency
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card shadow-xs text-foreground">
              <Map className="h-3.5 w-3.5 text-primary" /> Urban Land & Modern Cadastre
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
