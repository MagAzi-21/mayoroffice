import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PhoneCall,
  MessageCircle,
  ClipboardList,
  ShieldCheck,
  Send,
  CheckCircle2,
} from 'lucide-react';

export default function GrievanceSection() {
  const [ticketId, setTicketId] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    subCity: '',
    category: '',
    details: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomCode = 'WS-GR-2026-' + Math.floor(1000 + Math.random() * 9000);
    setTicketId(randomCode);
    setFormData({
      fullName: '',
      phone: '',
      subCity: '',
      category: '',
      details: '',
    });
  };

  return (
    <section id="grievance" className="border-b border-border/40 py-16 md:py-24 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground mb-2">
                Open Government
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                Direct Citizen Engagement & Municipal Hotline
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed mt-2">
                Mayor Etagegn Hailemariam Sisay believes that accountable governance begins with listening to the citizens of Wolaita Sodo. Report municipal issues or request public service assistance directly.
              </p>
            </div>

            {/* Hotline & Info Cards */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-foreground">
                    <PhoneCall className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">City Hotline</div>
                    <div className="text-base font-bold text-foreground">Dial 981</div>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-foreground">
                    <MessageCircle className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">Town Hall</div>
                    <div className="text-sm font-bold text-foreground">Bi-Monthly</div>
                  </div>
                </div>
              </div>
            </div>

            <Link
              to="/citizen-hub"
              className="inline-flex items-center text-sm font-medium text-foreground hover:underline gap-1.5"
            >
              <ClipboardList className="h-4 w-4" />
              Explore Municipal Service Directory & Guidelines
            </Link>
          </div>

          {/* Right Card Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 sm:p-8">
              <div className="flex items-center justify-between pb-6 border-b border-border/60 mb-6">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    Report a Civic Grievance
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Direct dispatch to Mayor's Public Service Taskforce
                  </p>
                </div>
                <span className="inline-flex items-center rounded-md border border-border px-2 py-0.5 text-xs font-medium bg-secondary text-secondary-foreground gap-1">
                  <ShieldCheck className="h-3 w-3" />
                  Secure
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="fullName"
                    className="text-xs font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                </div>

                {/* Phone & Sub-City Row */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="text-xs font-medium leading-none text-foreground">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+251 9..."
                      className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="subCity" className="text-xs font-medium leading-none text-foreground">
                      Sub-City / Woreda
                    </label>
                    <select
                      id="subCity"
                      required
                      value={formData.subCity}
                      onChange={(e) => setFormData({ ...formData, subCity: e.target.value })}
                      className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
                    >
                      <option value="" disabled>Select sub-city</option>
                      <option value="Mehal Sub-City">Mehal Sub-City</option>
                      <option value="Arada Sub-City">Arada Sub-City</option>
                      <option value="Mercato Sub-City">Mercato Sub-City</option>
                      <option value="Damota Sub-City">Damota Sub-City</option>
                      <option value="Seven Gates Corridor">Seven Gates Corridor</option>
                    </select>
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <label htmlFor="category" className="text-xs font-medium leading-none text-foreground">
                    Category of Issue
                  </label>
                  <select
                    id="category"
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  >
                    <option value="" disabled>Select issue category</option>
                    <option value="Road Drainage & Corridors">Road Drainage & Corridors</option>
                    <option value="Water Supply Interruption">Water Supply Interruption</option>
                    <option value="Street Lighting & Electric">Street Lighting & Electric</option>
                    <option value="Sanitation & Waste">Sanitation & Waste</option>
                    <option value="Trade Licensing & Service Delay">Trade Licensing & Service Delay</option>
                  </select>
                </div>

                {/* Details */}
                <div className="space-y-1.5">
                  <label htmlFor="details" className="text-xs font-medium leading-none text-foreground">
                    Details of Issue
                  </label>
                  <textarea
                    id="details"
                    required
                    rows="3"
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder="Describe the location and nature of the issue..."
                    className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 shadow gap-2 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Submit Issue & Generate Tracking ID
                </button>
              </form>

              {/* Alert Success State */}
              {ticketId && (
                <div
                  id="grievance-alert-success"
                  className="relative w-full rounded-lg border border-border bg-muted p-4 text-sm mt-4 flex items-start gap-3 animate-in fade-in duration-300"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold leading-none tracking-tight text-foreground">
                      Issue Received Successfully!
                    </h5>
                    <div className="text-xs text-muted-foreground mt-1.5">
                      Your Reference ID is{' '}
                      <strong className="font-mono text-foreground font-bold">{ticketId}</strong>. A municipal field officer will inspect the matter within 48 hours.
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
