import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  Award,
  Sparkles,
  Calendar,
  MapPin,
  Moon,
  Compass,
  ShieldCheck,
  Clock,
  Globe,
  Scroll,
  ExternalLink,
  GitMerge,
  Eye,
  Megaphone,
  Bell,
  HeartHandshake,
  Sparkle,
  Coins,
  Utensils,
  Leaf,
  Wine,
  Swords,
  Music,
  Flame,
  Check,
  CheckCircle,
  Layers,
  User,
  PlaneTakeoff,
  Heart,
  Mountain,
  Download,
  Headphones,
} from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';
import LearnWolayttatto from '../components/LearnWolayttatto';

export default function CulturePage() {
  const [activePhase, setActivePhase] = useState('phase1');
  const magneticCtaRef = useMagnetic(0.2);

  const handleDownloadSchedule = () => {
    alert(
      'Gifaataa 2026 Official Festival Dossier & Itinerary (PDF):\n\nYour download will begin shortly. Physical copies are also available at the Municipal Cultural Desk in Wolaita Sodo City Hall.'
    );
  };

  const handleViewDossier = () => {
    alert(
      'UNESCO Inscription Dossier (Ref 02315):\nFormally archived in the Wolaita Sodo Cultural Bureau and Federal Ministry of Tourism archives.'
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Header & Breadcrumb */}
      <div className="border-b border-border/40 bg-muted/20 py-8 md:py-12">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
              <Link to="/" className="hover:text-foreground transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-foreground font-medium">Culture & Heritage</span>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-primary font-semibold">Gifaataa Festival</span>
            </nav>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-primary text-primary-foreground gap-1.5">
                <Award className="h-3.5 w-3.5" />
                UNESCO Inscribed • December 2025
              </span>
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                File Reference: 02315
              </span>
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-background text-foreground">
                ጊፋታ • "The Beginning"
              </span>
              <a
                href="#learn-wolayttatto"
                className="inline-flex items-center rounded-md border border-[#0B4632]/30 px-2.5 py-0.5 text-xs font-semibold bg-[#0B4632]/10 text-[#0B4632] hover:bg-[#0B4632]/20 transition-colors gap-1.5"
              >
                <Headphones className="h-3.5 w-3.5" />
                Spoken Audio Lab
              </a>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground mt-2">
              Gifaataa: The Bridge from Darkness to Light
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl mt-1 leading-relaxed">
              Experience Wolaita Sodo’s timeless New Year festival of peace, reconciliation, and ancestral heritage — an institution of renewal inscribed on the UNESCO Representative List of the Intangible Cultural Heritage of Humanity.
            </p>
          </div>
        </div>
      </div>

      {/* Hero Cultural Visual & Highlights Section */}
      <section className="border-b border-border/40 py-12 md:py-16 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            {/* Left Details & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-primary" /> Ancestral New Year of the Wolaita People
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
                  A Living Institution of Peacemaking, Abundance & Celestial Harmony
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  In Wolayttatto, <strong className="text-foreground font-semibold">Gifaataa (ጊፋታ)</strong> literally signifies <em>"The Beginning"</em>. It marks the sacred transition from the months of rain and darkness (<em className="font-medium text-foreground">xumaa</em>) to the season of harvest, radiant sunshine, and spiritual illumination (<em className="font-medium text-foreground">poo’uwa</em>).
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  More than an annual celebration, Gifaataa functions as an ancient dispute resolution mechanism. Led by community elders (<em className="font-medium text-foreground">Cimaatta</em>), neighbours and clans must reconcile grievances and forgive debts before stepping into the new year.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="#festival-schedule"
                  ref={magneticCtaRef}
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-5 py-2 gap-2 transition-all"
                >
                  <Calendar className="h-4 w-4" />
                  Download 2026 Festival Schedule
                </a>
                <a
                  href="#visitor-guide"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-5 py-2 shadow-sm gap-2 transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  Plan Your Visit to Wolaita Sodo
                </a>
              </div>

              {/* Lunar Astronomy Callout */}
              <div className="rounded-xl border border-border bg-muted/40 p-4 sm:p-5 flex items-start gap-3 text-xs">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground mt-0.5">
                  <Moon className="h-4 w-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold text-foreground text-sm">Calculated by Traditional Astronomers</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    The festival date is calculated by traditional lunar astronomers (<em className="text-foreground">Kalaawaa / Aradua</em>) who track the lunar cycle across four distinct phases: <span className="font-medium text-foreground">Poo’uwa</span> (crescent), <span className="font-medium text-foreground">Xumaa</span> (dark moon), <span className="font-medium text-foreground">Xeeruwa</span>, and <span className="font-medium text-foreground">Goobanaa</span> (full moon).
                  </p>
                </div>
              </div>
            </div>

            {/* Right Hero Image Display */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border bg-card shadow-lg overflow-hidden relative group">
                <div className="aspect-[16/10] w-full bg-muted overflow-hidden relative">
                  <img
                    src="/img/gifaataa-hero.jpg"
                    alt="Gifaataa Festival Celebration with Mount Damota in Wolaita Sodo"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* Overlay Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur gap-1.5 shadow-sm">
                      <Award className="h-3.5 w-3.5 text-amber-400" />
                      UNESCO Inscribed Heritage
                    </span>
                  </div>

                  {/* Overlay Caption Bottom */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs uppercase tracking-wider text-amber-300 font-bold">Mount Damota Meadow Gathering</span>
                    <h3 className="text-lg font-bold tracking-tight">Gifaataa Festival Celebration</h3>
                    <p className="text-xs text-zinc-200 mt-1 line-clamp-2">
                      Wolaita elders and community dancers in traditional handwoven Dinguza attire inaugurating the new season with ceremonial blessings and songs of peace.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics Grid */}
      <section className="border-b border-border/40 py-8 bg-muted/20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Metric 1 */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Award className="h-3.5 w-3.5 text-primary" /> Global Heritage
              </span>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">UNESCO Inscribed</p>
              <span className="text-[11px] text-muted-foreground">December 2025 • File Ref 02315</span>
            </div>

            {/* Metric 2 */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-primary" /> Lunar Calculation
              </span>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">4 Moon Phases</p>
              <span className="text-[11px] text-muted-foreground">Determined by Kalaawaa astronomers</span>
            </div>

            {/* Metric 3 */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Core Pillar
              </span>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">Yelanna</p>
              <span className="text-[11px] text-muted-foreground">Universal reconciliation & peace</span>
            </div>

            {/* Metric 4 */}
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" /> Celebration Span
              </span>
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">10 Sacred Days</p>
              <span className="text-[11px] text-muted-foreground">Culminating in Goolo-Igetta</span>
            </div>
          </div>
        </div>
      </section>

      {/* UNESCO Recognition Showcase Section */}
      <section className="border-b border-border/40 py-16 md:py-24 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Section Header */}
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-semibold bg-secondary text-secondary-foreground gap-1.5">
              <Globe className="h-3.5 w-3.5 text-primary" />
              Global Cultural Milestone
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Inscribed on UNESCO's Representative List
            </h2>
            <p className="max-w-[700px] text-muted-foreground text-sm sm:text-base leading-relaxed">
              At the 20th session of the Intergovernmental Committee for the Safeguarding of the Intangible Cultural Heritage in December 2025, Gifaataa was formally inscribed on the Representative List of Humanity.
            </p>
          </div>

          {/* UNESCO Inscription Certificate Card */}
          <div className="rounded-2xl border-2 border-primary/20 bg-gradient-to-b from-card via-card to-muted/30 p-6 sm:p-10 shadow-sm relative overflow-hidden">
            <div className="absolute -right-16 -top-16 opacity-5 pointer-events-none">
              <Award className="h-80 w-80" />
            </div>

            <div className="grid gap-8 lg:grid-cols-12 items-center">
              {/* Certificate Transcript Left */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                    UNESCO Representative List of the Intangible Cultural Heritage of Humanity
                  </span>
                  <span className="text-xs text-muted-foreground">Reference: 02315</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  Official Citation of the Wolaita Ancestral New Year Festival
                </h3>

                <blockquote className="border-l-2 border-primary pl-4 text-sm sm:text-base text-muted-foreground italic leading-relaxed">
                  "Gifaataa is an exemplary institutional framework of indigenous peacebuilding, democratic community assembly, social solidarity, and seasonal celebration. Transmitted through generations of Wolaita families, the festival safeguards shared values of forgiveness, respect for nature, harmonious coexistence, and rich artistic expression."
                </blockquote>

                <div className="grid gap-3 sm:grid-cols-2 pt-2 text-xs">
                  <div className="flex items-center gap-2 text-foreground font-medium">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Co-elevated with Meskel, Gadaa, and Fichee-Chambalaalla</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground font-medium">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Safeguarding indigenous astronomical knowledge</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground font-medium">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Preserving Dinguza handloom weaving craftsmanship</span>
                  </div>
                  <div className="flex items-center gap-2 text-foreground font-medium">
                    <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                    <span>Reinforcing inter-generational reconciliation rituals</span>
                  </div>
                </div>
              </div>

              {/* Right Inscription Seal / Action */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 rounded-xl border border-border bg-background shadow-inner text-center space-y-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-1">
                  <Scroll className="h-8 w-8" />
                </div>
                <h4 className="text-base font-bold text-foreground">UNESCO Dossier 02315</h4>
                <p className="text-xs text-muted-foreground">
                  Access the complete municipal dossier, historical citations, and committee resolutions.
                </p>
                <button
                  type="button"
                  onClick={handleViewDossier}
                  className="inline-flex w-full items-center justify-center rounded-md text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 shadow gap-1.5 transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  View Inscription Record
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 4-Phase Festival Progression Section */}
      <section className="border-b border-border/40 py-16 md:py-24 bg-muted/20" id="festival-phases">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-semibold bg-secondary text-secondary-foreground gap-1.5">
              <GitMerge className="h-3.5 w-3.5 text-primary" />
              Ritual Architecture
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              The Four Sacred Phases of Gifaataa
            </h2>
            <p className="max-w-[700px] text-muted-foreground text-sm sm:text-base leading-relaxed">
              Celebrated over a sacred multi-day progression, Gifaataa guides the community through celestial calculation, universal reconciliation, bountiful feast, and equestrian triumph.
            </p>
          </div>

          {/* Phase Tabs */}
          <div className="flex justify-center">
            <div className="inline-flex h-11 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground max-w-full overflow-x-auto">
              <button
                type="button"
                onClick={() => setActivePhase('phase1')}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all gap-2 ${
                  activePhase === 'phase1'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>Phase 1</span>
                <span className="hidden sm:inline">• Lunar Proclamation</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePhase('phase2')}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all gap-2 ${
                  activePhase === 'phase2'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>Phase 2</span>
                <span className="hidden sm:inline">• Yelanna & Peace</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePhase('phase3')}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all gap-2 ${
                  activePhase === 'phase3'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>Phase 3</span>
                <span className="hidden sm:inline">• Feast of Bacho</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePhase('phase4')}
                className={`inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold transition-all gap-2 ${
                  activePhase === 'phase4'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span>Phase 4</span>
                <span className="hidden sm:inline">• Goolo-Igetta Climax</span>
              </button>
            </div>
          </div>

          {/* Phase Content Panels */}
          <div className="max-w-4xl mx-auto">
            {activePhase === 'phase1' && (
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm transition-opacity duration-300">
                <div className="flex items-center justify-between pb-4 border-b border-border/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                      01
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phase One: Celestial Reading</span>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">Lunar Sighting & Royal Proclamation (*Kalaawaa / Aradua*)</h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-medium bg-muted">
                    Mid-September
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  The festival begins under the watchful observations of the traditional astronomers (<em className="text-foreground font-medium">Kalaawaa / Aradua</em>). Stationed atop prominent elevations in Wolaita, they track the transition of the four lunar stations: <strong className="text-foreground">Poo’uwa</strong> (the emerging bright crescent), <strong className="text-foreground">Xumaa</strong> (the darkness), <strong className="text-foreground">Xeeruwa</strong>, and <strong className="text-foreground">Goobanaa</strong> (the full moon).
                </p>

                <div className="grid gap-4 sm:grid-cols-3 pt-2">
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Eye className="h-3.5 w-3.5 text-primary" /> Celestial Sighting
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Observation of the crescent moon signaling the end of cold torrential rains.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Megaphone className="h-3.5 w-3.5 text-primary" /> Council Announcement
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Elders dispatch heralds across all sub-cities and kebeles to declare festival dates.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Bell className="h-3.5 w-3.5 text-primary" /> Market Notification
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Merchants at Mercato & Arada prepare livestock and festive Dinguza wares.</p>
                  </div>
                </div>
              </div>
            )}

            {activePhase === 'phase2' && (
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm transition-opacity duration-300">
                <div className="flex items-center justify-between pb-4 border-b border-border/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                      02
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phase Two: Purification & Peacemaking</span>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">Reconciliation & Village Sanitation (*Yelanna*)</h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-medium bg-muted">
                    Festival Eve
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  Entering Gifaataa with harbored animosity or open litigation is strictly prohibited by Wolaita customary law. During <em className="text-foreground font-medium">Yelanna</em>, the entire physical and moral community undergoes cleansing. Elders (<em className="text-foreground font-medium">Cimaatta</em>) mediate disputes between neighbours, estranged families embrace, and communal springs and pathways are cleared.
                </p>

                <div className="grid gap-4 sm:grid-cols-3 pt-2">
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <HeartHandshake className="h-3.5 w-3.5 text-primary" /> Dispute Resolution
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Elders convene traditional mediation circles to resolve land and clan friction.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Sparkle className="h-3.5 w-3.5 text-primary" /> Hearth & Home Cleaning
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Homes are swept, painted, and decorated with fresh fragrant rushes.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Coins className="h-3.5 w-3.5 text-primary" /> Debt Forgiveness
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Creditors restructure or write off debts to allow impoverished households full feast access.</p>
                  </div>
                </div>
              </div>
            )}

            {activePhase === 'phase3' && (
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm transition-opacity duration-300">
                <div className="flex items-center justify-between pb-4 border-b border-border/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                      03
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phase Three: Communal Banquet</span>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">The Feast of Bacho & Elder Blessings</h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-medium bg-muted">
                    Main Feast Days
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  The culinary soul of Gifaataa centers upon <strong className="text-foreground">Bacho</strong> — an exquisite festive delicacy prepared with seasoned minced tender beef, artisanal spiced butter (<em className="text-foreground font-medium">Qeetta</em>), and fresh cottage curd (<em className="text-foreground font-medium">Ayiba</em>). Served atop large Enset leaves with <em className="text-foreground font-medium">Muccuwa & Unca</em> flatbreads and fermented <em className="text-foreground font-medium">Farsho</em> brew.
                </p>

                <div className="grid gap-4 sm:grid-cols-3 pt-2">
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Utensils className="h-3.5 w-3.5 text-primary" /> Bacho Delicacy
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Richly seasoned minced beef infused with indigenous mountain herbs.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Leaf className="h-3.5 w-3.5 text-primary" /> Enset Culture
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Muccuwa and Unca flatbreads celebrating the tree of life (Enset ventricosum).</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Wine className="h-3.5 w-3.5 text-primary" /> Farsho & Borde
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Traditional fermented cereal drinks shared during elder benedictions.</p>
                  </div>
                </div>
              </div>
            )}

            {activePhase === 'phase4' && (
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm transition-opacity duration-300">
                <div className="flex items-center justify-between pb-4 border-b border-border/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                      04
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Phase Four: Grand Climax</span>
                      <h3 className="text-xl font-bold tracking-tight text-foreground">Goolo-Igetta Grand Finale, Leke Games & Bonfires</h3>
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-medium bg-muted">
                    Festival Climax
                  </span>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  The festival culminates in <strong className="text-foreground">Goolo-Igetta</strong>: tens of thousands assemble in open meadows. Youth compete in the ancient <strong className="text-foreground">Leke</strong> hockey game using curved wooden clubs and a solid wooden ball. Horsemanship displays, the rhythmic <strong className="text-foreground">Kawo Zaye</strong> circle dance, and roaring twilight bonfires light the path into the prosperous new year.
                </p>

                <div className="grid gap-4 sm:grid-cols-3 pt-2">
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Swords className="h-3.5 w-3.5 text-primary" /> Leke Game
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Ancient field hockey tournament testing youth agility, stamina, and camaraderie.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Music className="h-3.5 w-3.5 text-primary" /> Kawo Zaye Circle Dance
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Mass circle dancing accompanied by traditional horns and antiphonal singing.</p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/40 p-4 space-y-1.5">
                    <h5 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                      <Flame className="h-3.5 w-3.5 text-primary" /> Twilight Bonfires
                    </h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">Symbolic illumination burning away the previous year’s sorrows and hardships.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Cultural Pillars Deep Dive: Dinguza, Games & Gastronomy */}
      <section className="border-b border-border/40 py-16 md:py-24 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Pillar 1: Dinguza Craftsmanship */}
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                Sacred Textile Heritage
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Dinguza: The Woven Soul of Wolaita
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Woven from locally cultivated cotton on traditional handlooms, <strong className="text-foreground font-semibold">Dinguza</strong> is the visual trademark of Wolaita identity. Its bold horizontal and vertical patterns of <span className="font-semibold text-foreground">Black, Red, and Yellow</span> represent fertility, courage, and spiritual enlightenment.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Under Mayor Etagegn’s civic administration, the city is establishing certified <strong className="text-foreground font-semibold">Dinguza Craft Clusters</strong> to protect master weavers, promote fair wages, and supply authentic regalia for diaspora visitors.
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Check className="h-4 w-4 text-primary" /> 100% Handwoven
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Check className="h-4 w-4 text-primary" /> Artisan Cooperative Support
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Check className="h-4 w-4 text-primary" /> Geographic Indication Protection
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border bg-card shadow-md overflow-hidden group">
                <div className="aspect-[16/9] w-full bg-muted overflow-hidden">
                  <img
                    src="/img/dinguza-craft.jpg"
                    alt="Master Artisan Weaving Dinguza Cloth in Wolaita Sodo"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-card border-t border-border/40">
                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground">Master Weaving Guild:</strong> Wolaita artisan operating traditional loom producing the bold black, red, and yellow Dinguza textile in Sodo.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Pillar 2: Leke Game & Equestrian Heritage */}
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 order-last lg:order-first">
              <div className="rounded-xl border border-border bg-card shadow-md overflow-hidden group">
                <div className="aspect-[16/9] w-full bg-muted overflow-hidden">
                  <img
                    src="/img/leke-game.jpg"
                    alt="Wolaita Youth Playing Ancient Leke Hockey Game in Meadows"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-card border-t border-border/40">
                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground">Ancient Leke Tournament:</strong> Wolaita youth competing in meadow field hockey with curved wooden clubs during the Gifaataa festivities.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                Indigenous Sports & Games
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Leke: Ancient Field Hockey of the Highlands
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Centuries before modern hockey, Wolaita youth practiced <strong className="text-foreground font-semibold">Leke</strong>. Armed with curved wooden sticks shaped from resilient highland timbers and chasing a carved wooden sphere, competing sub-cities face off in goodwill contests that symbolize physical agility, strategic unity, and friendly community rivalry.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Matches are accompanied by singing spectators, drum beats, and elder referees ensuring absolute sportsmanship in keeping with Gifaataa’s spirit of harmony.
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Check className="h-4 w-4 text-primary" /> Highland Meadow Grounds
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Check className="h-4 w-4 text-primary" /> Handcrafted Wooden Implements
                </span>
              </div>
            </div>
          </div>

          {/* Pillar 3: Gastronomy - Bacho & Enset Feast */}
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                Culinary Heritage & Gastronomy
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Bacho: The Sacred Festive Banquet
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Gifaataa feast tables are crowned by <strong className="text-foreground font-semibold">Bacho</strong>, accompanied by <strong className="text-foreground font-semibold">Muccuwa</strong> and <strong className="text-foreground font-semibold">Unca</strong> (steamed flatbreads made from fermented Kocho and Bulla derived from the indigenous Enset plant).
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Sharing Bacho represents communal equality: regardless of household wealth, community members share portions with elderly neighbors, travelers, and diaspora guests, washing the meal down with warm gourd sips of traditional <strong className="text-foreground font-semibold">Farsho</strong> and <strong className="text-foreground font-semibold">Borde</strong>.
              </p>
              <div className="flex items-center gap-4 pt-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Check className="h-4 w-4 text-primary" /> Farm-to-Table Indigenous Spices
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                  <Check className="h-4 w-4 text-primary" /> UNESCO Gastronomic Protection
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border bg-card shadow-md overflow-hidden group">
                <div className="aspect-[16/9] w-full bg-muted overflow-hidden">
                  <img
                    src="/img/bacho-feast.jpg"
                    alt="Traditional Wolaita Festive Feast featuring Bacho and Enset"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 bg-card border-t border-border/40">
                  <p className="text-xs text-muted-foreground">
                    <strong className="text-foreground">Traditional Banquet Spread:</strong> Bacho minced beef infused with spiced butter, served on fresh green Enset leaves with traditional earthenware gourds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mayoral Cultural Patronage & Cultural Village Project */}
      <section className="border-b border-border/40 py-16 md:py-24 bg-muted/20">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* Left Statement */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
                  Mayoral Address & Cultural Policy
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                  "Culture Is Our Compass for Economic Transformation"
                </h2>
                <blockquote className="border-l-2 border-primary pl-4 text-muted-foreground italic text-base sm:text-lg leading-relaxed">
                  "The UNESCO inscription of Gifaataa is not merely a badge of honor; it is an economic and civic mandate. As Mayor of Wolaita Sodo, my administration is investing ETB 95M in our dedicated Cultural Village & Open-Air Amphitheatre. We are equipping our youth with artisan skills, welcoming diaspora investors, and ensuring that our ancient New Year brings lasting prosperity to every neighborhood."
                </blockquote>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-sm">
                  EH
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Mayor Etagegn Hailemariam Sisay</div>
                  <div className="text-xs text-muted-foreground">Mayor of Wolaita Sodo City Administration • AMALI Fellow 2026</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 gap-2 transition-colors"
                >
                  <Layers className="h-4 w-4" />
                  View Cultural Village Capital Project
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 shadow-sm gap-2 transition-colors"
                >
                  <User className="h-4 w-4" />
                  Read Mayor's Profile
                </Link>
              </div>
            </div>

            {/* Right Project Rendering Card */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-border bg-card shadow-lg overflow-hidden">
                <div className="aspect-[16/10] w-full bg-muted overflow-hidden relative group">
                  <img
                    src="/img/cultural-village.jpg"
                    alt="Wolaita Cultural Village and Gifaataa Open-Air Amphitheatre Project"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-border/80 bg-background/95 p-3.5 backdrop-blur shadow-sm flex items-center justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Municipal Capital Priority</h4>
                      <p className="text-sm font-semibold text-foreground mt-0.5">Wolaita Cultural Village & Amphitheatre</p>
                      <p className="text-[11px] text-muted-foreground">ETB 95M Outlay • 4,500 Seating Capacity • In Progress</p>
                    </div>
                    <span className="rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold px-2 py-1 text-xs border border-emerald-500/30">
                      45% Built
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visitor & Diaspora Guide Section */}
      <section className="border-b border-border/40 py-16 md:py-24 bg-background" id="visitor-guide">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-semibold bg-secondary text-secondary-foreground gap-1.5">
              <Compass className="h-3.5 w-3.5 text-primary" />
              Travel & Hospitality
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Visitor & Diaspora Cultural Guide
            </h2>
            <p className="max-w-[700px] text-muted-foreground text-sm sm:text-base leading-relaxed">
              Wolaita Sodo warmly welcomes domestic travelers, diaspora families, and international researchers. Here is how to plan your journey and celebrate with respectful etiquette.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Card 1: How to Reach Wolaita Sodo */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <PlaneTakeoff className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground tracking-tight">Getting to Wolaita Sodo</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Connected via asphalt corridors from Addis Ababa (~315 km via Hawassa or Butajira). Regional flights operate daily via Ethiopian Airlines into Arba Minch (AMH) and Hawassa (AWA), with express shuttle connectivity into Sodo City Hall.
                </p>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1 border-t border-border/40 pt-3">
                <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> 7 Arterial Access Corridors</li>
                <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Modern inter-city bus terminal</li>
              </ul>
            </div>

            {/* Card 2: Cultural Etiquette & Greetings */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Heart className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground tracking-tight">Etiquette & Greetings</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Greeting with <strong className="text-foreground">"Saro! Saro!"</strong> (Peace be upon you) is standard. Always accept offered coffee, Muccuwa flatbread, or elder benedictions with both hands extended as a mark of mutual honor and humility.
                </p>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1 border-t border-border/40 pt-3">
                <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Traditional Dinguza sash recommended</li>
                <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Photography welcomed with consent</li>
              </ul>
            </div>

            {/* Card 3: Accommodations & Eco-Trek Pairing */}
            <div className="rounded-xl border border-border bg-card p-6 space-y-4 shadow-sm flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Mountain className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground tracking-tight">Eco-Trekking Mount Damota</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Pair your festival attendance with an eco-cultural trek up Mount Damota (2,908m). Panoramic views over the Great Rift Valley, visiting crater lakes, and exploring centuries-old highland herbal sanctuaries.
                </p>
              </div>
              <ul className="text-xs text-muted-foreground space-y-1 border-t border-border/40 pt-3">
                <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Star-rated hotels across Sodo Sub-Cities</li>
                <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Certified municipal tour guides</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Micro-Learning: Learn Wolayttatto */}
      <section className="border-b border-border/40 py-12 md:py-20 bg-background" id="learn-wolayttatto">
        <LearnWolayttatto />
      </section>

      {/* 2026 Festival Schedule Section with Download Action */}
      <section className="border-b border-border/40 py-16 md:py-24 bg-muted/20" id="festival-schedule">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center">
            <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-semibold bg-secondary text-secondary-foreground gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-primary" />
              Official 2026 Calendar
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Gifaataa 2026 Official Festival Program
            </h2>
            <p className="max-w-[700px] text-muted-foreground text-sm sm:text-base leading-relaxed">
              Mark your itinerary for Wolaita Sodo’s historic 2026 celebration. Times and kebele grounds are coordinated under the Municipal Cultural Desk.
            </p>
          </div>

          {/* Schedule Timeline Cards */}
          <div className="max-w-3xl mx-auto space-y-4">
            {/* Day 1 */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5">Day 1 • Thursday</span>
                  <span className="text-xs text-muted-foreground font-mono">Sep 24, 2026</span>
                </div>
                <h4 className="text-base font-bold text-foreground">Astronomical Proclamation & Yelanna Cleansing</h4>
                <p className="text-xs text-muted-foreground">Kalaawaa elders proclaim the crescent sighting. Sodo-wide sanitation drive and dispute reconciliation circles.</p>
              </div>
              <span className="text-xs font-medium text-foreground bg-muted px-3 py-1.5 rounded-md shrink-0 self-start sm:self-auto">Sub-Cities Wide</span>
            </div>

            {/* Day 2 */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5">Day 2 • Friday</span>
                  <span className="text-xs text-muted-foreground font-mono">Sep 25, 2026</span>
                </div>
                <h4 className="text-base font-bold text-foreground">Grand Feast of Bacho & Clan Benedictions</h4>
                <p className="text-xs text-muted-foreground">Preparation of Bacho minced beef dish and Enset flatbreads. Elders bless youth and distribute festive portions.</p>
              </div>
              <span className="text-xs font-medium text-foreground bg-muted px-3 py-1.5 rounded-md shrink-0 self-start sm:self-auto">All Households</span>
            </div>

            {/* Day 3 */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5">Day 3 • Saturday</span>
                  <span className="text-xs text-muted-foreground font-mono">Sep 26, 2026</span>
                </div>
                <h4 className="text-base font-bold text-foreground">Leke Tournament & Dinguza Cultural Expo</h4>
                <p className="text-xs text-muted-foreground">Meadow hockey competitions at Mount Damota foothills, followed by handloom textile exhibitions and folk poetry.</p>
              </div>
              <span className="text-xs font-medium text-foreground bg-muted px-3 py-1.5 rounded-md shrink-0 self-start sm:self-auto">Damota Meadow</span>
            </div>

            {/* Day 4 */}
            <div className="rounded-xl border border-border bg-card p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-primary text-primary-foreground text-xs font-bold px-2 py-0.5">Day 4 • Sunday</span>
                  <span className="text-xs text-muted-foreground font-mono">Sep 27, 2026</span>
                </div>
                <h4 className="text-base font-bold text-foreground">Goolo-Igetta Grand Assembly & Evening Bonfire</h4>
                <p className="text-xs text-muted-foreground">Mass equestrian exhibitions, Kawo Zaye circle dancing, Mayoral keynote address, and lighting of the sacred New Year bonfire.</p>
              </div>
              <span className="text-xs font-medium text-foreground bg-muted px-3 py-1.5 rounded-md shrink-0 self-start sm:self-auto">Sodo Stadium Grounds</span>
            </div>
          </div>

          {/* Download Schedule Action Box */}
          <div className="max-w-xl mx-auto text-center space-y-4 pt-4">
            <button
              type="button"
              onClick={handleDownloadSchedule}
              className="inline-flex items-center justify-center rounded-md text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6 shadow gap-2 transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Complete 2026 Festival Dossier & Guide (PDF)
            </button>
            <p className="text-[11px] text-muted-foreground">
              Includes maps of festival grounds, lodging directories, and contact numbers for the Municipal Cultural Desk.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
