import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  Building2,
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    org: '',
    email: '',
    phone: '',
    purpose: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = `WS-OFFICE-2026-${Math.floor(100 + Math.random() * 900)}`;
    setRefCode(code);
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Hero Banner */}
      <section className="border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                <Building className="h-3.5 w-3.5 text-primary" />
                Municipal Secretariat & Civic Directory
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Contact & City Hall Directory
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Reach the Executive Secretariat of Mayor Etagegn Hailemariam Sisay, coordinate diaspora investments, or contact sub-city administrative centers.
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
                    <span className="ml-1 md:ml-2 font-medium text-foreground">Contact</span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Details & Form Section */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: City Hall Headquarters & Info (5 Cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <MapPin className="h-3.5 w-3.5" /> Headquarters
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Wolaita Sodo City Hall
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  The central administrative complex is situated at the civic intersection between Mehal and Arada Sub-Cities, directly facing the southern vista of Mount Damota.
                </p>
              </div>

              {/* Contact Cards Stack */}
              <div className="space-y-4">
                {/* Physical Address Card */}
                <div className="rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Physical Address
                      </h3>
                      <p className="text-xs text-muted-foreground">Main Executive Avenue, City Hall</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground pl-12">
                    Wolaita Sodo City Administration Building
                    <br />
                    P.O. Box 84, Wolaita Sodo
                    <br />
                    South Ethiopia Regional State
                  </p>
                </div>

                {/* Telephones Card */}
                <div className="rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Phone Desks & Hotline
                      </h3>
                      <p className="text-xs text-muted-foreground">Official Direct Exchange</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 pl-12 text-muted-foreground">
                    <div className="flex justify-between">
                      <span>Citizen Service Hotline:</span>
                      <strong className="text-foreground font-mono">981</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Mayor's Executive Desk:</span>
                      <strong className="text-foreground font-mono">+251 46 551 2100</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Protocol & Appointments:</span>
                      <strong className="text-foreground font-mono">+251 46 551 2105</strong>
                    </div>
                  </div>
                </div>

                {/* Email Contacts Card */}
                <div className="rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
                        Official Email Routing
                      </h3>
                      <p className="text-xs text-muted-foreground">Monitored Daily by Secretariat</p>
                    </div>
                  </div>
                  <div className="text-xs space-y-1 pl-12">
                    <div>
                      <span className="text-muted-foreground">Executive Office:</span>
                      <a
                        href="mailto:mayor.office@wolaitasodo.gov.et"
                        className="text-primary hover:underline font-medium ml-1"
                      >
                        mayor.office@wolaitasodo.gov.et
                      </a>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Press & Media:</span>
                      <a
                        href="mailto:press@wolaitasodo.gov.et"
                        className="text-primary hover:underline font-medium ml-1"
                      >
                        press@wolaitasodo.gov.et
                      </a>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Investments:</span>
                      <a
                        href="mailto:invest@wolaitasodo.gov.et"
                        className="text-primary hover:underline font-medium ml-1"
                      >
                        invest@wolaitasodo.gov.et
                      </a>
                    </div>
                  </div>
                </div>

                {/* Working Hours Card */}
                <div className="rounded-xl border border-border bg-muted/30 p-5 space-y-2 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    Working Hours (East Africa Time / Ethiopia)
                  </div>
                  <div className="space-y-1 text-muted-foreground pt-1">
                    <div className="flex justify-between">
                      <span>Monday – Thursday:</span>
                      <strong className="text-foreground">8:30 AM – 12:30 PM | 1:30 PM – 5:30 PM</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Friday:</span>
                      <strong className="text-foreground">8:30 AM – 11:30 AM | 1:30 PM – 5:30 PM</strong>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span>Saturday & Sunday:</span>
                      <span>Closed (Emergency Desks Active 24/7)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Official Inquiry & Scheduling Form (7 Cols) */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                    Official Inquiry & Appointment Request
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Complete this official dispatch form to route communications to the Mayor's Executive Secretariat, Diaspora Desk, or Public Liaison.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cName" className="text-xs font-semibold text-foreground">
                        Your Full Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="text"
                        id="cName"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Full name"
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cOrg" className="text-xs font-semibold text-foreground">
                        Organization / Entity
                      </label>
                      <input
                        type="text"
                        id="cOrg"
                        value={formData.org}
                        onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                        placeholder="Company, NGO, Diaspora Assoc."
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="cEmail" className="text-xs font-semibold text-foreground">
                        Email Address <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="email"
                        id="cEmail"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@example.com"
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="cPhone" className="text-xs font-semibold text-foreground">
                        Phone Number <span className="text-destructive">*</span>
                      </label>
                      <input
                        type="tel"
                        id="cPhone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+251 9... / +1..."
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cPurpose" className="text-xs font-semibold text-foreground">
                      Purpose of Communication <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="cPurpose"
                      required
                      value={formData.purpose}
                      onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="" disabled>
                        Select Purpose
                      </option>
                      <option value="Official Appointment with Mayor Etagegn">
                        Official Appointment with Mayor Etagegn
                      </option>
                      <option value="Diaspora Investment & Business Partnership">
                        Diaspora Investment & Business Partnership
                      </option>
                      <option value="AMALI 2026 / International Civic Collaboration">
                        AMALI 2026 / International Civic Collaboration
                      </option>
                      <option value="Press Interview & Media Accreditation">
                        Press Interview & Media Accreditation
                      </option>
                      <option value="Public Works or Municipal Feedback">
                        Public Works or Municipal Feedback
                      </option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cSubject" className="text-xs font-semibold text-foreground">
                      Subject Line <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="text"
                      id="cSubject"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Brief subject"
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="cMessage" className="text-xs font-semibold text-foreground">
                      Detailed Message / Proposal <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="cMessage"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Detail the background, timeline, and requested civic action..."
                      className="flex min-h-[90px] w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 shadow gap-2 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    Transmit Message to Secretariat
                  </button>
                </form>

                {/* Success State */}
                {submitted && (
                  <div className="rounded-lg border border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2 text-emerald-900 dark:text-emerald-200 animate-in fade-in duration-300">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                      Communication Successfully Received
                    </div>
                    <p className="text-xs leading-relaxed">
                      Your inquiry has been registered under reference code:{' '}
                      <strong className="font-mono text-sm text-foreground bg-background px-2 py-0.5 rounded border border-border">
                        {refCode}
                      </strong>
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      The Protocol & Secretariat Office will respond via email or telephone within 2 business days.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-City Contact Quick Grid */}
      <section className="py-12 md:py-16 bg-muted/20 border-t border-border/40">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <Building2 className="h-3.5 w-3.5" /> Sub-City Contact Directory
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Direct Sub-City Administrative Desks
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Connect with local administrators for local zoning, woreda certificates, and neighborhood services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <h4 className="text-sm font-bold text-foreground">Mehal Sub-City Desk</h4>
              <p className="text-xs text-muted-foreground">City Hall Ground Floor Wing</p>
              <div className="pt-2 text-xs space-y-1">
                <div className="text-muted-foreground">
                  Tel: <strong className="text-foreground font-mono">+251 46 551 3101</strong>
                </div>
                <div className="text-muted-foreground">
                  Email: <span className="text-primary">mehal@wolaitasodo.gov.et</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <h4 className="text-sm font-bold text-foreground">Arada Sub-City Desk</h4>
              <p className="text-xs text-muted-foreground">Arada Main Street Complex</p>
              <div className="pt-2 text-xs space-y-1">
                <div className="text-muted-foreground">
                  Tel: <strong className="text-foreground font-mono">+251 46 551 3102</strong>
                </div>
                <div className="text-muted-foreground">
                  Email: <span className="text-primary">arada@wolaitasodo.gov.et</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <h4 className="text-sm font-bold text-foreground">Mercato Sub-City Desk</h4>
              <p className="text-xs text-muted-foreground">Central Terminal Trade Center</p>
              <div className="pt-2 text-xs space-y-1">
                <div className="text-muted-foreground">
                  Tel: <strong className="text-foreground font-mono">+251 46 551 3103</strong>
                </div>
                <div className="text-muted-foreground">
                  Email: <span className="text-primary">mercato@wolaitasodo.gov.et</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 space-y-2 shadow-sm">
              <h4 className="text-sm font-bold text-foreground">Damota Sub-City Desk</h4>
              <p className="text-xs text-muted-foreground">Northern Foothills Station</p>
              <div className="pt-2 text-xs space-y-1">
                <div className="text-muted-foreground">
                  Tel: <strong className="text-foreground font-mono">+251 46 551 3104</strong>
                </div>
                <div className="text-muted-foreground">
                  Email: <span className="text-primary">damota@wolaitasodo.gov.et</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
