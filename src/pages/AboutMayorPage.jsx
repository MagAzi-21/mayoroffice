import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Calendar,
  Mic,
  GraduationCap,
  Building,
  History,
  Scale,
  CheckCircle2,
  Award,
  Palette,
  Landmark,
  ShieldCheck,
  ArrowRight,
  Cross,
  BookOpen,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AboutMayorPage() {
  const containerRef = useScrollReveal({
    selector: '.bio-card',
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
              <span className="text-foreground font-medium">The Mayor</span>
            </nav>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                Executive Leadership Profile
              </span>
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-background text-foreground">
                AMALI 2026 Fellow
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground mt-2">
              Mayor Etagegn Hailemariam Sisay
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mt-1">
              Mayor of Wolaita Sodo City Administration, South Ethiopia Regional State. Dedicated to accountable governance, corridor infrastructure, and green urban resilience.
            </p>
          </div>
        </div>
      </div>

      {/* Biography Deep-Dive Section */}
      <section className="py-12 md:py-20 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Sticky Profile Card */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden sticky top-20">
                <div className="aspect-[4/5] w-full bg-muted overflow-hidden">
                  <img
                    src="/img/team-1.jpg"
                    alt="Mayor Etagegn Hailemariam Sisay"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-foreground">
                      Etagegn H. Mariam Sisay
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Mayor, Wolaita Sodo City Administration
                    </p>
                  </div>

                  <ul className="space-y-2 text-xs text-muted-foreground border-t border-border/40 pt-4">
                    <li className="flex justify-between py-1 border-b border-border/20">
                      <span className="text-muted-foreground">Office:</span>
                      <span className="font-medium text-foreground">Wolaita Sodo City Hall</span>
                    </li>
                    <li className="flex justify-between py-1 border-b border-border/20">
                      <span className="text-muted-foreground">Region:</span>
                      <span className="font-medium text-foreground">South Ethiopia Regional State</span>
                    </li>
                    <li className="flex justify-between py-1 border-b border-border/20">
                      <span className="text-muted-foreground">Affiliation:</span>
                      <span className="font-medium text-foreground">Prosperity Party</span>
                    </li>
                    <li className="flex justify-between py-1 border-b border-border/20">
                      <span className="text-muted-foreground">Fellowship:</span>
                      <span className="font-medium text-foreground">AMALI 4th Cohort (2026)</span>
                    </li>
                    <li className="flex justify-between py-1">
                      <span className="text-muted-foreground">Predecessor:</span>
                      <span className="font-medium text-foreground">Dr. Firew Moges Motta</span>
                    </li>
                  </ul>

                  <div className="pt-2 flex flex-col gap-2">
                    <Link
                      to="/contact"
                      className="inline-flex w-full items-center justify-center rounded-md text-xs font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-3 gap-1.5"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      Request Official Appointment
                    </Link>
                    <Link
                      to="/news"
                      className="inline-flex w-full items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-3 gap-1.5"
                    >
                      <Mic className="h-3.5 w-3.5" />
                      Speeches & Statements
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Detailed Biography */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground mb-3">
                  Biographical Overview
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Dedicated to Sustainable Urban Renewal & Inclusive Civic Prosperity
                </h2>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mt-4">
                  <strong className="font-semibold text-foreground">Mayor Etagegn Hailemariam Sisay</strong> is an accomplished public administrator, economist, and urban development leader currently serving as the Mayor of Wolaita Sodo City Administration in the South Ethiopia Regional State. Her tenure is marked by visionary leadership in corridor modernization, Mount Damota watershed conservation, municipal revenue digitalization, and gender-inclusive civic economic programs.
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed mt-3">
                  In 2026, Mayor Etagegn was selected as an international Fellow of the prestigious <strong>African Mayoral Leadership Initiative (AMALI)</strong>, joining executive civic leaders from across the African continent to implement transformational urban resilience agendas, build sustainable city financing models, and foster cross-continental municipal innovation.
                </p>
              </div>

              {/* Academic Qualifications */}
              <div className="bio-card rounded-xl border border-border bg-card p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/40">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold tracking-tight text-foreground uppercase">
                    Academic Qualifications
                  </h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
                    <span className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-2 py-0.5 text-[11px] font-medium">
                      Master of Arts (M.A.)
                    </span>
                    <h4 className="text-sm font-bold text-foreground">Socio-Economic Development & Planning</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Building className="h-3 w-3" /> Wolaita Sodo University
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-2">
                    <span className="inline-flex items-center rounded-md border border-input bg-background px-2 py-0.5 text-[11px] font-medium text-foreground">
                      Bachelor of Arts (B.A.)
                    </span>
                    <h4 className="text-sm font-bold text-foreground">Economics</h4>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Building className="h-3 w-3" /> Arba Minch University
                    </p>
                  </div>
                </div>
              </div>

              {/* Prior Leadership Timeline */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/40">
                  <History className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold tracking-tight text-foreground uppercase">
                    Prior Public Service & High-Level Roles
                  </h3>
                </div>
                <div className="space-y-4 border-l-2 border-border/60 pl-4 ml-2">
                  <div className="relative pl-2 space-y-1">
                    <div className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary border-2 border-background" />
                    <h4 className="text-sm font-bold text-foreground">Deputy Mayor — Wolaita Sodo City Administration</h4>
                    <span className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium bg-muted text-muted-foreground">
                      Municipal Governance
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Spearheaded urban development taskforces, municipal infrastructure coordination, and community civic outreach across all sub-cities.
                    </p>
                  </div>

                  <div className="relative pl-2 space-y-1">
                    <div className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary border-2 border-background" />
                    <h4 className="text-sm font-bold text-foreground">Vice Head — South Ethiopia NRS Public Service</h4>
                    <span className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium bg-muted text-muted-foreground">
                      Regional State Administration
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Led regional civil service reform, institutional capacity development, and merit-based public workforce modernization.
                    </p>
                  </div>

                  <div className="relative pl-2 space-y-1">
                    <div className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary border-2 border-background" />
                    <h4 className="text-sm font-bold text-foreground">Vice Head — Wolaita Zone Prosperity Party Secretariat</h4>
                    <span className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium bg-muted text-muted-foreground">
                      Political & Strategic Leadership
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Coordinated policy platforms, stakeholder dialogues, and youth/women inclusion initiatives across the zone.
                    </p>
                  </div>

                  <div className="relative pl-2 space-y-1">
                    <div className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary border-2 border-background" />
                    <h4 className="text-sm font-bold text-foreground">Sector Head — Trade and Market Development</h4>
                    <span className="inline-flex items-center rounded-md border border-border px-1.5 py-0.5 text-[10px] font-medium bg-muted text-muted-foreground">
                      Commercial Modernization
                    </span>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Restructured agricultural value chains, market access for smallholder producers, and consumer price regulation mechanisms.
                    </p>
                  </div>
                </div>
              </div>

              {/* Leadership Philosophy */}
              <div className="bio-card rounded-xl border border-border bg-card p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-border/40">
                  <Scale className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-semibold tracking-tight text-foreground uppercase">
                    Leadership Philosophy
                  </h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-foreground">Participatory Urban Planning</h5>
                      <p className="text-xs text-muted-foreground">Direct civic input through regular town halls and assemblies.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-foreground">Gender-Responsive Governance</h5>
                      <p className="text-xs text-muted-foreground">Economic security for women traders and maternal health expansions.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-foreground">Digital Municipal Transparency</h5>
                      <p className="text-xs text-muted-foreground">Zero-tolerance for corruption via transparent online permit systems.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <h5 className="text-xs font-bold text-foreground">Green Climate Resilience</h5>
                      <p className="text-xs text-muted-foreground">Mount Damota watershed afforestation and sustainable urban drainage.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Civic Leadership & Cultural Patronage */}
              <div className="bio-card rounded-xl border border-primary/30 bg-primary/5 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-border/40">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-semibold tracking-tight text-foreground uppercase">
                      Civic Leadership & Cultural Patronage
                    </h3>
                  </div>
                  <span className="inline-flex items-center rounded-md border border-primary/30 bg-background px-2 py-0.5 text-[11px] font-bold text-primary">
                    UNESCO Heritage 2025
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Under Mayor Etagegn’s leadership, Wolaita Sodo spearheaded the landmark municipal backing that culminated in the <strong>UNESCO Intangible Cultural Heritage of Humanity inscription of Gifaataa in December 2025 (File Ref 02315)</strong>. Mayor Etagegn serves as an active civic patron of indigenous knowledge, establishing dedicated micro-finance schemes for traditional <em>Dinguza</em> handloom weavers, commissioning the multi-purpose Wolaita Cultural Village, and transforming Gifaataa into a catalyst for tourism and social cohesion.
                </p>
                <div className="grid gap-3 sm:grid-cols-3 pt-1 text-xs">
                  <div className="rounded-lg border border-border bg-card p-3 space-y-1">
                    <span className="font-semibold text-foreground flex items-center gap-1.5">
                      <Palette className="h-3.5 w-3.5 text-primary" /> Dinguza Clusters
                    </span>
                    <p className="text-[11px] text-muted-foreground">Empowering 1,200+ women artisan weavers in cooperative textile workshops.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-3 space-y-1">
                    <span className="font-semibold text-foreground flex items-center gap-1.5">
                      <Landmark className="h-3.5 w-3.5 text-primary" /> Cultural Village
                    </span>
                    <p className="text-[11px] text-muted-foreground">ETB 95M capital investment in the open-air festival amphitheatre and museum.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-card p-3 space-y-1">
                    <span className="font-semibold text-foreground flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Yelanna Peace
                    </span>
                    <p className="text-[11px] text-muted-foreground">Institutionalizing customary dispute resolution across all municipal kebeles.</p>
                  </div>
                </div>
                <div className="pt-2">
                  <Link
                    to="/culture"
                    className="inline-flex items-center text-xs font-semibold text-primary hover:underline gap-1.5"
                  >
                    Explore Full Gifaataa Cultural Heritage Dossier <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* City Profile & Heritage Section */}
      <section className="border-t border-border/40 py-16 md:py-24 bg-muted/20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                City Profile
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Wolaita Sodo: "The City of Seven Gates"
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Wolaita Sodo is the commercial capital of Wolaita Zone and a premier metropolitan center in the South Ethiopia Regional State. Situated along the dramatic contours of the Great Rift Valley at the base of Mount Damota (elevation 1,600m to 2,500m), the city serves as a regional crossroads connecting southern Ethiopia with federal trade corridors.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Historically revered as <em>"The City of Seven Gates"</em>, Wolaita Sodo is anchored by seven arterial corridors radiating outward to surrounding administrative zones and agricultural breadbaskets. With over 510,000 residents, the city is a vibrant educational, medical, and commercial epicenter.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 pt-2">
                <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Cross className="h-3.5 w-3.5 text-primary" /> Specialized Healthcare
                  </h5>
                  <p className="text-xs text-muted-foreground mt-1">
                    Teaching hospitals and specialized referral centers serving the wider region.
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                  <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-primary" /> Academic Hub
                  </h5>
                  <p className="text-xs text-muted-foreground mt-1">
                    Wolaita Sodo University educating tens of thousands in sciences and engineering.
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-border overflow-hidden bg-muted aspect-square">
                <img src="/img/blog-2.jpg" alt="Mount Damota" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
              </div>
              <div className="space-y-3">
                <div className="rounded-xl border border-border overflow-hidden bg-muted aspect-video">
                  <img src="/img/carousel-1.jpg" alt="Wolaita Sodo City" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
                <div className="rounded-xl border border-border overflow-hidden bg-muted aspect-video">
                  <img src="/img/blog-3.jpg" alt="City Transformation" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
