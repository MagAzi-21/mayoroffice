import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  ChevronRight,
  LayoutGrid,
  Store,
  Map,
  IdCard,
  HardHat,
  ArrowRight,
  ShieldAlert,
  PhoneCall,
  Info,
  Send,
  CheckCircle2,
  Calendar,
  Clock,
  FileCheck,
  FileText,
  Download,
  Headphones,
} from 'lucide-react';

export default function CitizenHubPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subcity: '',
    kebele: '',
    category: '',
    description: '',
  });
  const [ticketCode, setTicketCode] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = `WS-GR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setTicketCode(randomCode);
    setSubmitted(true);
  };

  const handleDownload = (docName) => {
    alert(`Downloading ${docName} from the Wolaita Sodo Municipal Transparency Portal.`);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Hero Banner */}
      <section className="border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                <Users className="h-3.5 w-3.5 text-primary" />
                Open Government & Civic Portal
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Citizen Hub & Public Services
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Access municipal e-services, report local issues directly to the Mayor’s dispatch desk, review audited budgets, and participate in sub-city town halls.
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
                    <span className="ml-1 md:ml-2 font-medium text-foreground">Citizen Hub</span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Municipal Service Catalog */}
      <section className="py-12 md:py-16 border-b border-border/40 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <LayoutGrid className="h-3.5 w-3.5" /> One-Stop Municipal Directory
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Public Administrative Services
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Apply for permits, verify land documents, and renew licenses at any sub-city One-Stop center or initiate through the municipal desks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service 1: Trade & Business Permits */}
            <div className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Store className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground tracking-tight">Trade & Business Permits</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  New commercial licences, annual tax clearances, and stall registrations with streamlined 24-hour processing.
                </p>
              </div>
              <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Turnaround: 24-48h</span>
                <Link to="/contact" className="font-medium text-primary hover:underline flex items-center gap-1">
                  Inquire <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Service 2: Land & Property Registry */}
            <div className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <Map className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground tracking-tight">Land & Cadastral Registry</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Cadastral title deed verification, property boundary demarcation, and municipal lease clearing with anti-corruption digital audits.
                </p>
              </div>
              <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Digital Titling</span>
                <Link to="/contact" className="font-medium text-primary hover:underline flex items-center gap-1">
                  Cadastral <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Service 3: Vital Statistics & IDs */}
            <div className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <IdCard className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground tracking-tight">Vital Statistics & Kebele IDs</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Issuance of biometric resident ID cards, birth certificates, marriage licenses, and legal resident authentication across 5 sub-cities.
                </p>
              </div>
              <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">All Sub-Cities</span>
                <Link to="/contact" className="font-medium text-primary hover:underline flex items-center gap-1">
                  Woredas <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            {/* Service 4: Building & Civil Construction */}
            <div className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="space-y-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                  <HardHat className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-foreground tracking-tight">Building & Structural Permits</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Architectural drawing approvals, structural safety reviews, and environmental conformity checks for residential and commercial works.
                </p>
              </div>
              <div className="pt-3 border-t border-border/50 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Urban Planning</span>
                <Link to="/contact" className="font-medium text-primary hover:underline flex items-center gap-1">
                  Engineering <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* Civic & Cultural Language Orientation Banner */}
          <div className="rounded-2xl border border-border/80 bg-gradient-to-r from-[#0B4632]/10 via-[#DDA10C]/10 to-transparent p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-sm">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#0B4632] text-white">
                <Headphones className="h-3.5 w-3.5" />
                <span>Civic Hospitality & Linguistic Orientation</span>
              </div>
              <h3 className="text-xl font-bold tracking-tight text-foreground">
                Learn Spoken Wolayttatto: Essential Civic & Festival Dialogue
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Connect with municipal personnel, community elders, and local merchants with confidence. Practice authentic audio pronunciations guided by cultural mentors.
              </p>
            </div>
            <Link
              to="/learn-wolaytta"
              className="inline-flex items-center justify-center rounded-lg text-xs font-bold bg-[#0B4632] text-white hover:bg-[#0B4632]/90 h-11 px-5 shadow gap-2 transition-all shrink-0"
            >
              <span>Launch Audio Lab</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Grievance & Issue Submission Section */}
      <section className="py-12 md:py-16 bg-muted/20" id="grievance">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Context & Helplines (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                  <ShieldAlert className="h-3.5 w-3.5 text-primary" />
                  48-Hour Response Covenant
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Report an Issue or Civic Grievance
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Mayor Etagegn Hailemariam Sisay’s administration enforces a strict civic service protocol. Every registered grievance is logged directly onto the Mayor’s oversight dashboard and dispatched to the designated sub-city administrator.
                </p>
              </div>

              {/* Rapid Helplines Card */}
              <div className="rounded-xl border border-border bg-card p-6 space-y-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-foreground">Immediate Emergency Desks</h3>
                    <p className="text-xs text-muted-foreground">24/7 Rapid Incident Dispatch</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-border/50">
                    <span className="text-muted-foreground">Mayor's Civic Rapid Hotline</span>
                    <strong className="text-foreground font-mono text-sm">981</strong>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-border/50">
                    <span className="text-muted-foreground">Sodo Water Burst & Leaks</span>
                    <strong className="text-foreground font-mono">+251 46 551 2411</strong>
                  </div>
                  <div className="flex items-center justify-between pb-2 border-b border-border/50">
                    <span className="text-muted-foreground">Electric Grid & Lighting</span>
                    <strong className="text-foreground font-mono">+251 46 551 2288</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Municipal Fire & Rescue</span>
                    <strong className="text-foreground font-mono text-sm text-red-600">939</strong>
                  </div>
                </div>
              </div>

              {/* Accountability Charter Note */}
              <div className="rounded-xl border border-border bg-muted/40 p-5 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-semibold text-foreground">
                  <Info className="h-4 w-4 text-primary" />
                  What Happens After Submission?
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  You will instantly receive a unique alphanumeric tracking code. Our field inspection team visits the site within 24 hours, and you receive an SMS status notification upon corrective resolution.
                </p>
              </div>
            </div>

            {/* Form Card (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Municipal Incident & Grievance Registration
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Complete this verified form to register your issue on the public record.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="citizen-name" className="text-xs font-semibold text-foreground">
                        Citizen / Complainant Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        id="citizen-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Full Name"
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="citizen-phone" className="text-xs font-semibold text-foreground">
                        Phone Number <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="tel"
                        id="citizen-phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+251 9..."
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="issue-subcity" className="text-xs font-semibold text-foreground">
                        Sub-City Location <span className="text-destructive">*</span>
                      </label>
                      <select
                        id="issue-subcity"
                        required
                        value={formData.subcity}
                        onChange={(e) => setFormData({ ...formData, subcity: e.target.value })}
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      >
                        <option value="" disabled>
                          Select Sub-City
                        </option>
                        <option value="Mehal Sub-City">Mehal Sub-City</option>
                        <option value="Arada Sub-City">Arada Sub-City</option>
                        <option value="Mercato Sub-City">Mercato Sub-City</option>
                        <option value="Damota Sub-City">Damota Sub-City</option>
                        <option value="Seven Gates Corridor">Seven Gates Corridor</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="issue-kebele" className="text-xs font-semibold text-foreground">
                        Kebele / Specific Landmark
                      </label>
                      <input
                        type="text"
                        id="issue-kebele"
                        value={formData.kebele}
                        onChange={(e) => setFormData({ ...formData, kebele: e.target.value })}
                        placeholder="e.g. Near Tona Roundabout, Kebele 02"
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="issue-category" className="text-xs font-semibold text-foreground">
                      Responsible Bureau / Category <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="issue-category"
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="" disabled>
                        Choose Category
                      </option>
                      <option value="Roads & Stormwater Drainage">Roads & Stormwater Drainage</option>
                      <option value="Water Distribution & Leakage">Clean Water Distribution & Leakage</option>
                      <option value="Street Lighting & Electricity">Street Lighting & Electricity Grid</option>
                      <option value="Sanitation & Solid Waste">Sanitation & Solid Waste Collection</option>
                      <option value="Trade Licensing & Market Stalls">Trade Licensing & Market Stalls</option>
                      <option value="Cadastral & Land Bureau">Cadastral & Land Administration</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="issue-desc" className="text-xs font-semibold text-foreground">
                      Description of Incident / Grievance <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="issue-desc"
                      required
                      rows={4}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Detail the location, duration, and nature of the issue..."
                      className="flex min-h-[90px] w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 shadow gap-2 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    Register Grievance & Generate Tracking Code
                  </button>
                </form>

                {/* Success Alert */}
                {submitted && (
                  <div className="rounded-lg border border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2 text-emerald-900 dark:text-emerald-200 animate-in fade-in duration-300">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      Grievance Successfully Dispatched!
                    </div>
                    <p className="text-xs leading-relaxed">
                      Your official tracking code is:{' '}
                      <strong className="font-mono text-sm text-foreground bg-background px-2 py-0.5 rounded border border-border">
                        {ticketCode}
                      </strong>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      A confirmation record has been logged in the Mayor's Dispatch Register. Sub-city inspectors have been notified.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Democratic Assemblies & Open Budgets Section */}
      <section className="py-12 md:py-16 border-t border-border/40 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Town Hall Schedule Card */}
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <Calendar className="h-3.5 w-3.5" /> Civic Assemblies
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Mayor's Public Town Hall Schedule
                  </h3>
                </div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Mayor Etagegn hosts structured bi-monthly assemblies across sub-cities where residents directly ask questions, scrutinize local budgets, and vote on community priorities.
              </p>

              <div className="space-y-3">
                <div className="rounded-lg border border-border bg-muted/20 p-4 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <strong className="text-xs sm:text-sm font-bold text-foreground block">
                      Mehal & Arada Sub-City Assembly
                    </strong>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Last Saturday of Month • Sodo Cinema Hall
                    </span>
                  </div>
                  <span className="rounded-md border border-border px-2 py-0.5 text-[11px] font-semibold bg-background text-foreground shrink-0">
                    Open Public
                  </span>
                </div>

                <div className="rounded-lg border border-border bg-muted/20 p-4 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <strong className="text-xs sm:text-sm font-bold text-foreground block">
                      Mercato Traders & Women Pavilion Review
                    </strong>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> Mid-Month Review • Sodo Central Stalls
                    </span>
                  </div>
                  <span className="rounded-md border border-border px-2 py-0.5 text-[11px] font-semibold bg-background text-foreground shrink-0">
                    Economic Forum
                  </span>
                </div>

                <div className="rounded-lg border border-border bg-muted/20 p-4 flex items-center justify-between gap-3">
                  <div className="space-y-1">
                    <strong className="text-xs sm:text-sm font-bold text-foreground block">
                      Damota Environmental & Youth Forum
                    </strong>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" /> First Sunday of Quarter • University Hall
                    </span>
                  </div>
                  <span className="rounded-md border border-border px-2 py-0.5 text-[11px] font-semibold bg-background text-foreground shrink-0">
                    Climate Action
                  </span>
                </div>

                {/* Gifaataa 2026 Festival & Yelanna Cleanliness Drive */}
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <strong className="text-xs sm:text-sm font-bold text-foreground block">
                        Gifaataa 2026 Festival & Yelanna Sanitation Drive
                      </strong>
                      <span className="rounded bg-primary text-primary-foreground px-1.5 py-0.5 text-[10px] font-bold">
                        UNESCO
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-primary" /> Sep 24 - 27, 2026 • Citywide & Damota Grounds
                    </span>
                    <p className="text-[11px] text-muted-foreground pt-0.5">
                      Official lunar calendar declaration by Kalaawaa astronomers, municipal sanitation campaign, and customary dispute resolution assemblies.
                    </p>
                  </div>
                  <Link
                    to="/culture"
                    className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent text-xs font-semibold h-8 px-3 shrink-0 gap-1 shadow-sm self-start sm:self-auto transition-colors"
                  >
                    View Dossier <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Open Budget & Performance Reports Card */}
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <FileCheck className="h-3.5 w-3.5" /> Open Governance
                </span>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  Public Budgets & Performance Audits
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                In adherence with the AMALI transparency standard, all audited municipal spending, donor grants, and contractor disbursements are published for citizen scrutiny.
              </p>

              <div className="space-y-3">
                <div className="rounded-lg border border-border bg-background p-4 flex items-center justify-between gap-3 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-foreground">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-foreground block">
                        2026 Annual Municipal Budget (PDF)
                      </span>
                      <span className="text-[11px] text-muted-foreground">ETB 1.2 Billion Capital Allocation Plan</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownload('Wolaita Sodo 2026 Annual Budget Report')}
                    className="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-3 gap-1.5 shadow-sm transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                </div>

                <div className="rounded-lg border border-border bg-background p-4 flex items-center justify-between gap-3 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-foreground">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-foreground block">
                        Mount Damota Watershed Masterplan (PDF)
                      </span>
                      <span className="text-[11px] text-muted-foreground">Environmental & Hydrology Feasibility</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownload('Mount Damota Watershed Masterplan')}
                    className="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-3 gap-1.5 shadow-sm transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                </div>

                <div className="rounded-lg border border-border bg-background p-4 flex items-center justify-between gap-3 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-foreground">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-foreground block">
                        Sub-City Procurement Audit 2025/26
                      </span>
                      <span className="text-[11px] text-muted-foreground">Internal Audit & Anti-Corruption Bureau</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDownload('Sub-City Procurement Audit Summary')}
                    className="inline-flex items-center justify-center rounded-md text-xs font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-3 gap-1.5 shadow-sm transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
