import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Layers,
  Download,
  Target,
  CheckCircle2,
  Route,
  GitBranch,
  Waves,
  SunMedium,
  Sprout,
  Droplet,
  Trees,
  Recycle,
  Laptop,
  CreditCard,
  FileText,
  MessageSquare,
  GraduationCap,
  Terminal,
  Wrench,
  Coins,
  HeartHandshake,
  Store,
  Wallet,
  HeartPulse,
  Landmark,
  Award,
  Palette,
  Mountain,
  ArrowRight,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function VisionPage() {
  const containerRef = useScrollReveal({
    selector: '.vision-pillar-card',
    distance: 25,
    stagger: 0.08,
  });

  return (
    <div ref={containerRef}>
      {/* Page Header & Breadcrumb */}
      <div className="border-b border-border/40 bg-muted/20 py-8 md:py-12">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
              <Link to="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-foreground font-medium">Vision & Pillars</span>
            </nav>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                Strategic Agenda 2026 - 2030
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mt-2">
              Vision & Transformative Pillars
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mt-1">
              The Core Policy Pillars guiding the sustainable modernization, green climate resilience, and economic revitalization of Wolaita Sodo.
            </p>
          </div>
        </div>
      </div>

      {/* Overview Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center mb-16">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                Strategic Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                A Blueprint for Green Urban Modernization
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Under Mayor Etagegn Hailemariam Sisay, Wolaita Sodo is embarking on a comprehensive master agenda designed to elevate our status as the vibrant metropolitan heart of the South Ethiopia Regional State.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed">
                By harmonizing physical infrastructure expansion with environmental conservation at Mount Damota, our administration guarantees that economic growth directly benefits every citizen, family, and local entrepreneur.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 gap-2"
                >
                  <Layers className="h-4 w-4" />
                  View Active Capital Projects
                </Link>
                <Link
                  to="/citizen-hub"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 shadow-sm gap-2"
                >
                  <Download className="h-4 w-4" />
                  Citizen Services & Plan
                </Link>
              </div>
            </div>

            {/* Strategic Targets Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/40">
                  <Target className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold tracking-tight text-foreground uppercase">
                    Core Targets (2026 - 2030)
                  </h3>
                </div>
                <ul className="space-y-3 text-xs text-muted-foreground">
                  <li className="flex items-start gap-2.5 pb-2.5 border-b border-border/20">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground font-semibold">100% Corridor Modernization:</strong>
                      <p className="text-muted-foreground mt-0.5">
                        Upgrading all 7 arterial gates with asphalt, walkways, and drainage.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5 pb-2.5 border-b border-border/20">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground font-semibold">Damota Watershed Protection:</strong>
                      <p className="text-muted-foreground mt-0.5">
                        Planting 5 million saplings and constructing high-gravity reservoirs.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5 pb-2.5 border-b border-border/20">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground font-semibold">End-to-End Service Digitalization:</strong>
                      <p className="text-muted-foreground mt-0.5">
                        Eliminating paper delays for business licences and title deeds.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-foreground font-semibold">10,000+ Youth & Women Micro-Enterprises:</strong>
                      <p className="text-muted-foreground mt-0.5">
                        Seed capital grants and apprentice partnerships with WSU.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Deep Dive into Pillars */}
          <div className="space-y-8">
            <div className="border-b border-border/40 pb-4">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground mb-2">
                Pillar Architecture
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Detailed Breakdown of the Pillars
              </h2>
            </div>

            {/* Pillar 1 */}
            <div id="pillar1" className="vision-pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Route className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase">Pillar 01</span>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Seven Gates Arteries & Corridor Modernization
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Wolaita Sodo’s historic moniker as <em>"The City of Seven Gates"</em> stems from its arterial corridors connecting federal trade highways with regional agricultural breadbaskets. Pillar 1 focuses on transforming these conduits into multi-modal transit corridors with dedicated pedestrian lanes, modern stormwater conduits, and smart LED lighting.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <GitBranch className="h-3.5 w-3.5 text-primary" /> Dual-Carriageway Arterials
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Expanding major avenues outward from Tona Roundabout to regional exits.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Waves className="h-3.5 w-3.5 text-primary" /> Stormwater Drainage
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Reinforced concrete conduits preventing seasonal overflow from Damota slopes.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <SunMedium className="h-3.5 w-3.5 text-primary" /> Solar Street Lighting
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Continuous 24/7 illumination enhancing night commerce and public safety.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div id="pillar2" className="vision-pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Sprout className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase">Pillar 02</span>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Damota Green Eco-Shield & Potable Water Expansion
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Mount Damota is the ecological crown of Wolaita Sodo. This pillar secures the mountain watershed to combat soil erosion, recharge subterranean aquifers, and deliver potable water continuously to underserviced sub-cities.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Droplet className="h-3.5 w-3.5 text-primary" /> Gravity Water Reservoirs
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    40,000 m³ capacity water treatment and distribution network.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Trees className="h-3.5 w-3.5 text-primary" /> Green Legacy Tree Planting
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Indigenous afforestation stabilizing steep contours and preventing landslides.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Recycle className="h-3.5 w-3.5 text-primary" /> Modern Waste Management
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Modernized solid waste sorting facilities and municipal organic compost hubs.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div id="pillar3" className="vision-pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <Laptop className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase">Pillar 03</span>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Digital Civic Delivery & Municipal Revenue Transparency
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ensuring every municipal tax birr is transparently collected and invested directly into civic infrastructure. Eliminating bureaucracy through online portals and structured citizen oversight.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <CreditCard className="h-3.5 w-3.5 text-primary" /> Cashless e-Tax Payments
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Electronic municipal fee collection eliminating middleman leakages.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-primary" /> Digital Land Cadastre
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Digitized land records and property deeds guaranteeing ownership security.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <MessageSquare className="h-3.5 w-3.5 text-primary" /> Civic Grievance Tracking
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Unique tracking ID for all municipal complaints with a 48-hour response SLA.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 4 */}
            <div id="pillar4" className="vision-pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase">Pillar 04</span>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Youth Employment, Vocational Tech & Digital Hubs
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Harnessing the immense demographic energy of Wolaita Sodo’s youth through vocational excellence, coding incubators, and micro-venture grants in collaboration with Wolaita Sodo University.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-primary" /> Sodo Tech Incubator
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    High-speed connectivity and co-working spaces for young freelancers and coders.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Wrench className="h-3.5 w-3.5 text-primary" /> TVET Apprenticeships
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Hands-on trade certifications in automotive, metalwork, and electrical fields.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Coins className="h-3.5 w-3.5 text-primary" /> Youth Venture Seed Fund
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Matching micro-capital for certified youth cooperatives in all sub-cities.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 5 */}
            <div id="pillar5" className="vision-pillar-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-foreground">
                    <HeartHandshake className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground uppercase">Pillar 05</span>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Women’s Economic Empowerment & Social Inclusion
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Recognizing women as primary architects of municipal stability. Delivering sheltered commercial spaces, revolving credit, and maternal healthcare enhancements.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Store className="h-3.5 w-3.5 text-primary" /> Women Traders Pavilions
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Dedicated, secure commercial spaces in modernized municipal markets.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Wallet className="h-3.5 w-3.5 text-primary" /> Revolving Credit Facility
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Low-interest micro-finance loans designed for female household heads.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <HeartPulse className="h-3.5 w-3.5 text-primary" /> Maternal Health Upgrades
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Refurbishing maternity and infant wards across sub-city health centers.
                  </p>
                </div>
              </div>
            </div>

            {/* Pillar 6: Sustainable Tourism & Cultural Heritage */}
            <div id="pillar6" className="vision-pillar-card rounded-xl border border-primary/30 bg-primary/5 text-card-foreground shadow-sm p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-border/40">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Landmark className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-muted-foreground uppercase">Pillar 06</span>
                      <span className="inline-flex items-center rounded-md border border-primary/30 bg-background px-2 py-0.5 text-[10px] font-bold text-primary">
                        UNESCO 2025
                      </span>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-foreground">
                      Sustainable Tourism, Creative Economy & Eco-Heritage
                    </h3>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Positioning Wolaita Sodo as South Ethiopia’s premier cultural tourism hub by pairing the UNESCO-inscribed Gifaataa cultural heritage with Mount Damota eco-trekking, Dinguza handloom artisan cooperatives, and municipal festival amphitheatre infrastructure.
              </p>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border bg-card p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-primary" /> UNESCO Heritage Economy
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Annual Gifaataa celebration attracting international diaspora and cultural travelers.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Palette className="h-3.5 w-3.5 text-primary" /> Dinguza Artisan Clusters
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Supporting women-led traditional handloom weaving clusters and fair-trade export.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 space-y-1.5">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Mountain className="h-3.5 w-3.5 text-primary" /> Mount Damota Eco-Trails
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Pairing high-altitude biodiversity trekking with indigenous Wolaita living heritage.
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/culture"
                  className="inline-flex items-center text-xs font-semibold text-primary hover:underline gap-1.5"
                >
                  Explore Dedicated Gifaataa Culture Dossier & 2026 Schedule <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
