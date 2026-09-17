import React from 'react';
import { Link } from 'react-router-dom';
import {
  Compass,
  Map,
  Navigation,
  Droplet,
  Store,
  Truck,
  Plane,
  Sun,
  ArrowRightLeft,
  Cpu,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function SevenGatesCorridors() {
  const containerRef = useScrollReveal({
    selector: '.corridor-card',
    distance: 25,
    stagger: 0.06,
  });

  const corridors = [
    {
      num: '01',
      gate: 'North Gate',
      title: 'Damota Eco-Watershed',
      desc: 'Protects the Mount Damota biosphere with high-gravity potable water catchments and terraced afforestation.',
      focusLabel: 'Catchment Focus',
      tagText: 'Biosphere Guard',
      tagIcon: Droplet,
      tagColor: 'text-emerald-600',
    },
    {
      num: '02',
      gate: 'East Gate',
      title: 'Dimtu Commercial Arterial',
      desc: 'Regional trade corridor connecting agricultural producer cooperatives with metropolitan wholesale logistics hubs.',
      focusLabel: 'Market Axis',
      tagText: 'Trade Logistics',
      tagIcon: Store,
      tagColor: 'text-primary',
    },
    {
      num: '03',
      gate: 'South-East Gate',
      title: 'Bodditi Regional Link',
      desc: 'High-capacity dual asphalt highway integrating Wolaita Sodo into the national trunk freight system.',
      focusLabel: 'Trunk Corridor',
      tagText: 'National Highway',
      tagIcon: Truck,
      tagColor: 'text-primary',
    },
    {
      num: '04',
      gate: 'South Gate',
      title: 'Airport & Logistics',
      desc: 'Wolaita Sodo Airport logistics corridor facilitating agro-export processing, cold storage, and rapid transit.',
      focusLabel: 'Aviation Corridor',
      tagText: 'Rapid Export',
      tagIcon: Plane,
      tagColor: 'text-sky-600',
    },
    {
      num: '05',
      gate: 'South-West Gate',
      title: 'Sawla Transport Spine',
      desc: 'Metropolitan link opening up southern mineral and agricultural valleys with solar-lit roadside commerce.',
      focusLabel: 'Roadside Growth',
      tagText: 'Solar Commerce',
      tagIcon: Sun,
      tagColor: 'text-amber-600',
    },
    {
      num: '06',
      gate: 'West Gate',
      title: 'Gofa Regional Artery',
      desc: 'Spurring inter-regional commodity exchange with modern weigh stations and digital toll integrations.',
      focusLabel: 'Inter-Regional',
      tagText: 'Digital Toll',
      tagIcon: ArrowRightLeft,
      tagColor: 'text-primary',
    },
    {
      num: '07',
      gate: 'North-West Gate',
      title: 'Areka Agri-Tech Link',
      desc: 'Connecting agricultural tech research from regional colleges directly to peri-urban farming collectives.',
      focusLabel: 'Innovation Arc',
      tagText: 'Agri-Tech Network',
      tagIcon: Cpu,
      tagColor: 'text-primary',
    },
  ];

  return (
    <section ref={containerRef} className="border-b border-border/40 py-16 md:py-24 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
              <Compass className="h-3.5 w-3.5 mr-1.5 text-primary" />
              AMALI 2026 Strategic Corridors
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              The Seven Gates of Wolaita Sodo
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Historically known as the "City of Seven Gates", Wolaita Sodo is connecting its historic regional entry corridors into modern economic, green, and trade arteries.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-md text-xs sm:text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 shadow-sm gap-2 shrink-0"
          >
            <Map className="h-4 w-4" />
            Explore All Corridors
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {corridors.map((c) => {
            const Icon = c.tagIcon;
            return (
              <div
                key={c.num}
                className="corridor-card rounded-xl border border-border bg-card p-5 space-y-3 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                      {c.num}
                    </span>
                    <span className="text-[11px] font-semibold text-muted-foreground tracking-wide uppercase flex items-center gap-1">
                      <Navigation className="h-3 w-3 text-primary" /> {c.gate}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
                    {c.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {c.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-border/50 flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">{c.focusLabel}</span>
                  <span className={`font-medium ${c.tagColor} flex items-center gap-1`}>
                    <Icon className="h-3 w-3" /> {c.tagText}
                  </span>
                </div>
              </div>
            );
          })}

          {/* 08: Unified Strategic Framework */}
          <div className="corridor-card rounded-xl border border-primary/30 bg-primary/5 p-5 space-y-3 shadow-sm relative overflow-hidden flex flex-col justify-between hover:shadow-md transition-all duration-300 hover:-translate-y-1">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-primary bg-primary/20 px-2 py-0.5 rounded">
                  2026
                </span>
                <span className="text-[11px] font-semibold text-primary tracking-wide uppercase flex items-center gap-1">
                  <Layers className="h-3 w-3" /> Unified Network
                </span>
              </div>
              <h3 className="text-base font-bold text-foreground tracking-tight">
                Integrated Corridor Master Plan
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                84+ km of modern arterial roadways unifying Wolaita Sodo under Mayor Etagegn’s AMALI 2026 sustainable mobility charter.
              </p>
            </div>
            <div className="pt-3 border-t border-border/50">
              <Link
                to="/vision#pillar1"
                className="inline-flex items-center justify-center w-full rounded-md text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-8 px-3 shadow gap-1.5"
              >
                <span>View Corridor Strategy</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
