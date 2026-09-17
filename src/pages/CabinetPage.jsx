import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ChevronRight,
  Crown,
  Award,
  UserCheck,
  Hammer,
  LayoutList,
  Building2,
  Building,
  Home,
  ShoppingBag,
  Mountain,
  Network,
  DollarSign,
  Compass,
  Droplet,
  Heart,
  Shield,
  Leaf,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function CabinetPage() {
  const containerRef = useScrollReveal({
    selector: '.cabinet-card',
    distance: 25,
    stagger: 0.08,
  });

  return (
    <div ref={containerRef}>
      {/* Page Hero Banner */}
      <section className="border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                Municipal Executive Governance
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Cabinet & Executive Leadership
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                The leadership team and bureau heads executing Wolaita Sodo's municipal transformation under the administration of Mayor Etagegn Hailemariam Sisay.
              </p>
            </div>
            <div className="flex items-center text-xs text-muted-foreground self-start md:self-auto">
              <ol className="inline-flex items-center space-x-1 md:space-x-2">
                <li className="inline-flex items-center">
                  <Link to="/" className="hover:text-foreground transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    <Link to="/about" className="ml-1 md:ml-2 hover:text-foreground transition-colors">
                      The Mayor
                    </Link>
                  </div>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="ml-1 md:ml-2 font-medium text-foreground">Cabinet</span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Executive Leadership Cards */}
      <section className="py-12 md:py-16 border-b border-border/40 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Crown className="h-3.5 w-3.5" /> Executive Directorate
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              City Executive Committee
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Direct oversight of municipal policy, cross-bureau coordination, and civic resource stewardship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* 1. The Mayor */}
            <div className="cabinet-card rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <div>
                <div className="relative h-72 w-full bg-muted overflow-hidden">
                  <img
                    src="/img/team-1.jpg"
                    alt="Mayor Etagegn Hailemariam Sisay"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-md bg-primary text-primary-foreground px-2.5 py-0.5 text-xs font-semibold shadow-sm">
                      <Award className="h-3 w-3" /> Mayor of Wolaita Sodo
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-3 text-center">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    Etagegn Hailemariam Sisay
                  </h3>
                  <p className="text-xs font-semibold text-primary">Mayor, City Administration</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Chief Executive of Wolaita Sodo City Administration, South Ethiopia Regional State. AMALI 2026 Fellow spearheading urban climate resilience and digital civic delivery.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-border/50 text-center">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center w-full rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 shadow-sm gap-2"
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  View Full Biography & Record
                </Link>
              </div>
            </div>

            {/* 2. Deputy Mayor */}
            <div className="cabinet-card rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <div>
                <div className="relative h-72 w-full bg-muted overflow-hidden">
                  <img
                    src="/img/team-2.jpg"
                    alt="Office of the Deputy Mayor"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center rounded-md bg-secondary text-secondary-foreground border border-border px-2.5 py-0.5 text-xs font-semibold shadow-sm">
                      Infrastructure Lead
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-3 text-center">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    Office of the Deputy Mayor
                  </h3>
                  <p className="text-xs font-semibold text-muted-foreground">
                    Public Works & Infrastructure
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Manages execution of the Seven Gates arterial corridor program, municipal storm drainage networks, and engineering contractor compliance across all wards.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-border/50 text-center">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center w-full rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 shadow-sm gap-2"
                >
                  <Hammer className="h-3.5 w-3.5" />
                  Inspect Capital Projects
                </Link>
              </div>
            </div>

            {/* 3. City Manager */}
            <div className="cabinet-card rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-1">
              <div>
                <div className="relative h-72 w-full bg-muted overflow-hidden">
                  <img
                    src="/img/team-3.jpg"
                    alt="Municipal City Manager"
                    className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center rounded-md bg-secondary text-secondary-foreground border border-border px-2.5 py-0.5 text-xs font-semibold shadow-sm">
                      Operations & Civil Service
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-3 text-center">
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    Municipal City Manager
                  </h3>
                  <p className="text-xs font-semibold text-muted-foreground">
                    Operations & Revenue Modernization
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Directs civil service efficiency, municipal property registries, digital revenue administration, and citizen-facing One-Stop center operational delivery.
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 border-t border-border/50 text-center">
                <Link
                  to="/citizen-hub"
                  className="inline-flex items-center justify-center w-full rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 shadow-sm gap-2"
                >
                  <LayoutList className="h-3.5 w-3.5" />
                  Civic Service Catalog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-City Administrations Section */}
      <section className="py-12 md:py-16 bg-muted/20 border-b border-border/40">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Building2 className="h-3.5 w-3.5" /> Territorial Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Wolaita Sodo Sub-City Administrations
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Decentralized civic administration bringing municipal governance directly into neighborhood woredas.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* 1. Mehal Sub-City */}
            <div className="cabinet-card rounded-xl border border-border bg-card p-6 space-y-3 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Building className="h-5 w-5" />
                </div>
                <span className="rounded-md border border-border px-2 py-0.5 text-[10px] font-semibold bg-muted/30 text-foreground uppercase">
                  Central Zone
                </span>
              </div>
              <h3 className="text-base font-bold text-foreground tracking-tight">Mehal Sub-City</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Civic and commercial heart of Wolaita Sodo. Houses the City Hall, regional financial institutions, and central administrative courts.
              </p>
              <div className="pt-3 border-t border-border/50 text-[11px] text-muted-foreground space-y-1">
                <div><strong>Focus:</strong> Digital licensing & civic registry</div>
                <div><strong>Desk:</strong> Mehal One-Stop Hall</div>
              </div>
            </div>

            {/* 2. Arada Sub-City */}
            <div className="cabinet-card rounded-xl border border-border bg-card p-6 space-y-3 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Home className="h-5 w-5" />
                </div>
                <span className="rounded-md border border-border px-2 py-0.5 text-[10px] font-semibold bg-muted/30 text-foreground uppercase">
                  Heritage & Living
                </span>
              </div>
              <h3 className="text-base font-bold text-foreground tracking-tight">Arada Sub-City</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Historical and established residential quadrant. Frontline focus on maternal primary health centers, neighborhood green spaces, and schools.
              </p>
              <div className="pt-3 border-t border-border/50 text-[11px] text-muted-foreground space-y-1">
                <div><strong>Focus:</strong> Maternal clinic & urban greening</div>
                <div><strong>Desk:</strong> Arada Administrative Complex</div>
              </div>
            </div>

            {/* 3. Mercato Sub-City */}
            <div className="cabinet-card rounded-xl border border-border bg-card p-6 space-y-3 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <span className="rounded-md border border-border px-2 py-0.5 text-[10px] font-semibold bg-muted/30 text-foreground uppercase">
                  Trade & Commerce
                </span>
              </div>
              <h3 className="text-base font-bold text-foreground tracking-tight">Mercato Sub-City</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Regional trading capital housing the Central Modern Marketplace, 1,200 women-trader sheltered stalls, and inter-city transport logistics hubs.
              </p>
              <div className="pt-3 border-t border-border/50 text-[11px] text-muted-foreground space-y-1">
                <div><strong>Focus:</strong> Women's commerce & sanitation</div>
                <div><strong>Desk:</strong> Mercato Terminal Center</div>
              </div>
            </div>

            {/* 4. Damota Sub-City */}
            <div className="cabinet-card rounded-xl border border-border bg-card p-6 space-y-3 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Mountain className="h-5 w-5" />
                </div>
                <span className="rounded-md border border-border px-2 py-0.5 text-[10px] font-semibold bg-muted/30 text-foreground uppercase">
                  Eco & Slopes
                </span>
              </div>
              <h3 className="text-base font-bold text-foreground tracking-tight">Damota Sub-City</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Northern foothill quadrant encompassing Mount Damota’s primary watershed, community forestry nurseries, and gravity water infrastructure.
              </p>
              <div className="pt-3 border-t border-border/50 text-[11px] text-muted-foreground space-y-1">
                <div><strong>Focus:</strong> Watershed eco-shield & clean water</div>
                <div><strong>Desk:</strong> Damota Ridge Station</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Municipal Portfolios & Bureaus */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Network className="h-3.5 w-3.5" /> Functional Departments
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              City Administration Bureaus
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Specialized operational portfolios accountable for municipal development deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="cabinet-card rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2.5 text-foreground font-bold text-sm">
                <DollarSign className="h-4 w-4 text-primary" />
                Finance & Economic Development
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Manages budget formulation, tax modernization, digital payment integration, and capital allocation accounting.
              </p>
            </div>

            <div className="cabinet-card rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2.5 text-foreground font-bold text-sm">
                <Compass className="h-4 w-4 text-primary" />
                Urban Infrastructure & Construction
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Supervises arterial roads, civil construction permits, stormwater channels, and structural engineering inspections.
              </p>
            </div>

            <div className="cabinet-card rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2.5 text-foreground font-bold text-sm">
                <Droplet className="h-4 w-4 text-primary" />
                Water & Sewerage Services Authority
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Operates municipal reservoirs, water quality testing labs, transmission pipelines, and domestic connection programs.
              </p>
            </div>

            <div className="cabinet-card rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2.5 text-foreground font-bold text-sm">
                <Heart className="h-4 w-4 text-primary" />
                Women, Children & Social Affairs
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Implements the Women’s Economic Fund, child safety measures, market stall quotas, and vulnerable household subsidies.
              </p>
            </div>

            <div className="cabinet-card rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2.5 text-foreground font-bold text-sm">
                <Shield className="h-4 w-4 text-primary" />
                Peace, Security & Civic Order
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Maintains public safety, emergency dispatch services (981), traffic coordination, and municipal market peace.
              </p>
            </div>

            <div className="cabinet-card rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <div className="flex items-center gap-2.5 text-foreground font-bold text-sm">
                <Leaf className="h-4 w-4 text-primary" />
                Environment & Urban Beautification
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Directs solid waste management, tree planting along corridors, Mount Damota afforestation, and public park upkeep.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
