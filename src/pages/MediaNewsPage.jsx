import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Megaphone,
  ChevronRight,
  Award,
  Calendar,
  MapPin,
  FileBadge,
  FileText,
  ScrollText,
  ClipboardCheck,
  FolderDown,
  Download,
  Newspaper,
  User,
  Mail,
  Phone,
  Share2,
  ExternalLink,
} from 'lucide-react';

export default function MediaNewsPage() {
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleDownloadPressKit = () => {
    alert('Downloading Official Mayor Etagegn Media Kit (ZIP - 24.8 MB)');
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput) {
      setEmailSubscribed(true);
      setEmailInput('');
      setTimeout(() => setEmailSubscribed(false), 4000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Hero Banner */}
      <section className="border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                <Megaphone className="h-3.5 w-3.5 text-primary" />
                Official Communiqués & Press Room
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Media Centre & Speeches
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Authorized press statements, mayoral keynote addresses, and strategic communiqués from the Office of Mayor Etagegn Hailemariam Sisay.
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
                    <span className="ml-1 md:ml-2 font-medium text-foreground">Media & Speeches</span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Primary Articles Column (8 Cols) */}
            <div className="lg:col-span-8 space-y-8">
              {/* Featured Article: AMALI 2026 */}
              <article
                className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden"
                id="amali"
              >
                <div className="relative w-full h-72 sm:h-96 overflow-hidden bg-muted group">
                  <img
                    src="/img/blog-3.jpg"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt="AMALI 2026 Leadership Cohort"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-background/90 backdrop-blur px-3 py-1 text-xs font-semibold text-foreground border border-border/50 shadow-sm">
                      <Award className="h-3.5 w-3.5 text-primary" />
                      International Fellowship
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      March 12, 2026
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      Addis Ababa & Cape Town
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
                      <FileBadge className="h-3.5 w-3.5" />
                      Official Press Release
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground hover:text-foreground/90 transition-colors">
                    Mayor Etagegn Hailemariam Sisay Inducted into AMALI 2026 Leadership Cohort
                  </h2>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    The African Mayoral Leadership Initiative (AMALI) has officially welcomed Mayor Etagegn Hailemariam Sisay of Wolaita Sodo to its prestigious 4th leadership cohort.
                  </p>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    Following the esteemed footsteps of preceding leadership in Wolaita Sodo, Mayor Etagegn joins selected civic leaders from across the African continent. Her participation focuses on mobilizing blended public-private climate finance for the Mount Damota watershed and establishing Wolaita Sodo as a regional pioneer in digital revenue mobilization and gender-equal trade zones.
                  </p>

                  {/* Key Quote Block */}
                  <div className="rounded-lg border-l-4 border-primary bg-muted/40 p-4 sm:p-5 space-y-2">
                    <p className="text-sm italic text-foreground leading-relaxed font-medium">
                      "Our cities in Ethiopia and Africa hold tremendous vitality. Through AMALI, Wolaita Sodo is forging partnerships that bring sustainable urban technologies and green financing straight to our communities."
                    </p>
                    <span className="block text-xs font-semibold text-muted-foreground tracking-wide uppercase">
                      — Mayor Etagegn Hailemariam Sisay
                    </span>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border/50 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">Filed Under:</span>
                      <span className="rounded-md border border-border px-2 py-0.5 bg-muted/30 text-muted-foreground">
                        Global Diplomacy
                      </span>
                      <span className="rounded-md border border-border px-2 py-0.5 bg-muted/30 text-muted-foreground">
                        Urban Governance
                      </span>
                    </div>
                    <span className="text-muted-foreground font-mono">Reference: PR-2026-03-ET</span>
                  </div>
                </div>
              </article>

              {/* Article 2: Damota Eco-Shield */}
              <article
                className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden"
                id="damota"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-5 relative h-60 sm:h-auto bg-muted group">
                    <img
                      src="/img/carousel-1.jpg"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      alt="Mount Damota Watershed"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center rounded-md bg-background/90 backdrop-blur px-2 py-0.5 text-xs font-semibold text-foreground border border-border">
                        Environment
                      </span>
                    </div>
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Calendar className="h-3 w-3" />
                        <span>February 24, 2026</span>
                        <span>•</span>
                        <span>Watershed Protection</span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground hover:text-foreground/90 transition-colors">
                        Launch of Mount Damota Watershed Conservation & Afforestation
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2">
                        Community mobilization brings together Wolaita Sodo youth, environmental officers, and elders to restore steep ridge lines and safeguard the city’s primary freshwater aquifer.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        <FileText className="h-3.5 w-3.5" />
                        Official Statement
                      </span>
                      <span className="text-muted-foreground">2,400+ Seedlings Planted</span>
                    </div>
                  </div>
                </div>
              </article>

              {/* Article 3: Digital Finance & Anti-Corruption */}
              <article
                className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden"
                id="digital"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-5 relative h-60 sm:h-auto bg-muted group">
                    <img
                      src="/img/blog-1.jpg"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      alt="Digital Municipal Finance"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center rounded-md bg-background/90 backdrop-blur px-2 py-0.5 text-xs font-semibold text-foreground border border-border">
                        Governance
                      </span>
                    </div>
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Calendar className="h-3 w-3" />
                        <span>January 18, 2026</span>
                        <span>•</span>
                        <span>City Council Plenary</span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground hover:text-foreground/90 transition-colors">
                        Address to City Council: Accelerating Digitization & Revenue Transparency
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2">
                        Full transcript of Mayor Etagegn’s opening speech outlining the rollout of cashless trade permit payments, automated property titling, and biometric revenue auditing to eliminate corruption.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        <ScrollText className="h-3.5 w-3.5" />
                        Speech Transcript
                      </span>
                      <span className="text-muted-foreground">Official Record</span>
                    </div>
                  </div>
                </div>
              </article>

              {/* Article 4: Seven Gates Corridor Briefing */}
              <article
                className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden"
                id="corridors"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12">
                  <div className="sm:col-span-5 relative h-60 sm:h-auto bg-muted group">
                    <img
                      src="/img/blog-2.jpg"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      alt="Seven Gates Arterials"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center rounded-md bg-background/90 backdrop-blur px-2 py-0.5 text-xs font-semibold text-foreground border border-border">
                        Infrastructure
                      </span>
                    </div>
                  </div>
                  <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Calendar className="h-3 w-3" />
                        <span>December 04, 2025</span>
                        <span>•</span>
                        <span>Urban Corridors</span>
                      </div>
                      <h3 className="text-xl font-bold tracking-tight text-foreground hover:text-foreground/90 transition-colors">
                        Phase II Seven Gates Corridor Expansion Progress Briefing
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mt-2">
                        Municipal Engineering Bureau presents progress on the dual-lane asphalt conduits, standard drainage systems, pedestrian solar-lit walkways, and organized public bus hubs connecting Wolaita Sodo to regional arterial routes.
                      </p>
                    </div>
                    <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-primary">
                        <ClipboardCheck className="h-3.5 w-3.5" />
                        Engineering Briefing
                      </span>
                      <span className="text-muted-foreground">84+ km Network</span>
                    </div>
                  </div>
                </div>
              </article>
            </div>

            {/* Sidebar (4 Cols) */}
            <aside className="lg:col-span-4 space-y-6">
              {/* Media Kit Download Card */}
              <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
                    <FolderDown className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Official Media Kit</h3>
                    <p className="text-xs text-muted-foreground">Press Assets & Authorized Bios</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Includes official high-resolution mayoral portraits, vector City Administration crests, authorized biographic profiles, and 2026 Strategic Plan summary slides for verified media outlets.
                </p>
                <div className="rounded-md border border-border bg-muted/30 p-3 space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center justify-between">
                    <span>Format:</span>
                    <strong className="text-foreground">ZIP Archive (24.8 MB)</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Updated:</span>
                    <strong className="text-foreground">March 2026</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDownloadPressKit}
                  className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 shadow gap-2 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  Download Press Kit (.zip)
                </button>
              </div>

              {/* Press & Media Enquiries Card */}
              <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground">
                    <Newspaper className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Press Office Enquiries</h3>
                    <p className="text-xs text-muted-foreground">Accreditation & Interviews</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Accredited journalists and production crews seeking interviews with Mayor Etagegn or civic filming permissions in Wolaita Sodo:
                </p>
                <div className="space-y-3 pt-2 text-xs">
                  <div className="flex items-start gap-2.5">
                    <User className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <span className="font-medium text-foreground block">Press Secretary</span>
                      <span className="text-muted-foreground">Office of the Mayor, City Hall</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <span className="font-medium text-foreground block">Direct Press Email</span>
                      <a href="mailto:press@wolaitasodo.gov.et" className="text-primary hover:underline">
                        press@wolaitasodo.gov.et
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Phone className="h-4 w-4 text-muted-foreground mt-0.5" />
                    <div>
                      <span className="font-medium text-foreground block">Press Desk Phone</span>
                      <span className="text-muted-foreground">+251 46 551 2304 / 981</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Channels */}
              <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-muted/40 text-foreground">
                    <Share2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">Official Channels</h3>
                    <p className="text-xs text-muted-foreground">Verified Civic Broadcasts</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Subscribe for real-time announcements, emergency civic bulletins, and municipal notices:
                </p>
                <div className="space-y-2 pt-1">
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-blue-600 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                      @MayorEtagegnOfficial
                    </span>
                    <ExternalLink className="h-3 w-3 text-muted-foreground" />
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-sky-500 fill-current" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" />
                      </svg>
                      @MayorEtagegn
                    </span>
                    <ExternalLink className="h-3 w-3 text-muted-foreground" />
                  </a>
                  <a
                    href="https://telegram.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-xs font-medium text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    <span className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-blue-400 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                      t.me/WolaitaSodoCityAdmin
                    </span>
                    <ExternalLink className="h-3 w-3 text-muted-foreground" />
                  </a>
                </div>
              </div>

              {/* Newsletter Sign-up */}
              <div className="rounded-xl border border-border bg-muted/30 p-6 space-y-3">
                <h4 className="text-sm font-bold text-foreground">Subscribe to Press Alerts</h4>
                <p className="text-xs text-muted-foreground">
                  Receive press statements directly to your email inbox as soon as they are published.
                </p>
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="journalist@media.com"
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center rounded-md text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-8 px-3 shadow transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
                {emailSubscribed && (
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold animate-in fade-in">
                    Thank you! Subscribed to official media alerts.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
