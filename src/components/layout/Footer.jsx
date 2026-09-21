import React from 'react';
import { Link } from 'react-router-dom';
import { Landmark, MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background text-foreground">
      <div className="container px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid gap-8 grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
          {/* Col 1: Brand & Bio */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
                <Landmark className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-foreground leading-none">Wolaita Sodo</span>
                <span className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase mt-0.5">
                  City Administration
                </span>
              </div>
            </div>
            <p className="text-xs text-muted-foreground max-w-sm leading-relaxed">
              Metropolitan Centre of South Ethiopia Regional State. Dedicated to transparent leadership, green prosperity, and modern municipal infrastructure across the City of Seven Gates.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.936 9.936 0 0024 4.59z" />
                </svg>
              </a>
              <a
                href="https://telegram.org"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground text-muted-foreground transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <polygon points="10 15 15 12 10 9" fill="currentColor" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-foreground">Navigation</h5>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/about" className="hover:text-foreground transition-colors">The Mayor</Link></li>
              <li><Link to="/team" className="hover:text-foreground transition-colors">Executive Cabinet</Link></li>
              <li><Link to="/vision" className="hover:text-foreground transition-colors">2026 Vision</Link></li>
              <li><Link to="/projects" className="hover:text-foreground transition-colors">Capital Projects</Link></li>
              <li><Link to="/culture" className="hover:text-foreground transition-colors">Culture (Gifaataa)</Link></li>
              <li><Link to="/learn-wolaytta" className="hover:text-foreground transition-colors text-primary font-medium">Learn Wolayttatto (Audio Lab)</Link></li>
              <li><Link to="/citizen-hub" className="hover:text-foreground transition-colors">Citizen Hub</Link></li>
              <li><Link to="/news" className="hover:text-foreground transition-colors">Media Centre</Link></li>
              <li><Link to="/contact" className="hover:text-foreground transition-colors">Contact Office</Link></li>
            </ul>
          </div>

          {/* Col 3: Strategic Pillars */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-foreground">Strategic Pillars</h5>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li><Link to="/vision#pillar1" className="hover:text-foreground transition-colors">Seven Gates Arteries</Link></li>
              <li><Link to="/vision#pillar2" className="hover:text-foreground transition-colors">Damota Eco-Shield</Link></li>
              <li><Link to="/vision#pillar3" className="hover:text-foreground transition-colors">Digital Civic Delivery</Link></li>
              <li><Link to="/vision#pillar4" className="hover:text-foreground transition-colors">Youth Tech Hubs</Link></li>
              <li><Link to="/vision#pillar5" className="hover:text-foreground transition-colors">Women's Fund</Link></li>
            </ul>
          </div>

          {/* Col 4: City Hall Contacts */}
          <div className="space-y-3">
            <h5 className="text-xs font-semibold uppercase tracking-wider text-foreground">City Hall</h5>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-start gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-foreground shrink-0 mt-0.5" />
                <span>City Hall, P.O. Box 84, Wolaita Sodo, Ethiopia</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-foreground shrink-0" />
                <span>Hotline: 981 / +251 46 551 2100</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-foreground shrink-0" />
                <span>mayor.office@wolaitasodo.gov.et</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-foreground shrink-0" />
                <span>Mon - Fri: 8:30 AM - 5:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="mt-12 border-t border-border/40 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>&copy; 2026 Wolaita Sodo City Administration. All Rights Reserved.</p>
          <p className="text-[11px]">South Ethiopia Regional State • AMALI Fellowship Portal</p>
        </div>
      </div>
    </footer>
  );
}
