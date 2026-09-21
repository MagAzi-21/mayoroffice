import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Landmark, X, ChevronDown, Award, Headphones } from 'lucide-react';

export default function MobileSheet({ isOpen, onClose }) {
  const location = useLocation();
  const [isCultureExpanded, setIsCultureExpanded] = useState(true);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const navItemsBefore = [
    { label: 'Home', path: '/' },
    { label: 'The Mayor', path: '/about' },
    { label: 'Executive Cabinet', path: '/team' },
    { label: 'Vision & Pillars', path: '/vision' },
    { label: 'Projects', path: '/projects' },
  ];

  const navItemsAfter = [
    { label: 'Citizen Hub', path: '/citizen-hub' },
    { label: 'Media & Speeches', path: '/news' },
    { label: 'Contact', path: '/contact' },
  ];

  const isCultureActive =
    location.pathname === '/culture' ||
    location.pathname === '/gifaataa' ||
    location.pathname === '/learn-wolaytta' ||
    location.pathname === '/language';

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div
        className={`fixed inset-y-0 right-0 z-[100] w-full max-w-xs bg-background p-6 shadow-2xl transition-transform duration-300 border-l border-border md:hidden flex flex-col justify-between overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-border">
            <div className="flex items-center space-x-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
                <Landmark className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold tracking-tight text-foreground leading-none">Office of the Mayor</span>
                <span className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase mt-0.5">Wolaita Sodo City</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5 py-5 text-sm font-medium">
            {navItemsBefore.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-accent text-accent-foreground font-semibold'
                      : 'hover:bg-accent hover:text-accent-foreground text-muted-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Collapsible Culture & Heritage Section */}
            <div className="py-1">
              <button
                type="button"
                onClick={() => setIsCultureExpanded((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors ${
                  isCultureActive
                    ? 'bg-accent/60 text-accent-foreground font-semibold'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <span>Culture & Heritage</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isCultureExpanded ? 'rotate-180 text-foreground' : 'text-muted-foreground'
                  }`}
                />
              </button>

              {/* Sub-Items Slide-Down */}
              {isCultureExpanded && (
                <div className="pl-3 pr-1 pt-1 space-y-1 animate-in fade-in-0 duration-200">
                  <Link
                    to="/culture"
                    onClick={onClose}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                      location.pathname === '/culture'
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Award className="h-3.5 w-3.5 text-[#B91C1C]" />
                    <div className="flex items-center justify-between w-full">
                      <span>Gifaataa Festival</span>
                      <span className="text-[10px] text-[#B91C1C] font-bold">UNESCO</span>
                    </div>
                  </Link>

                  <Link
                    to="/learn-wolaytta"
                    onClick={onClose}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                      location.pathname === '/learn-wolaytta'
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                    }`}
                  >
                    <Headphones className="h-3.5 w-3.5 text-[#0B4632]" />
                    <div className="flex items-center justify-between w-full">
                      <span>Language Hub</span>
                      <span className="text-[10px] text-[#DDA10C] font-bold bg-[#DDA10C]/10 px-1.5 py-0.2 rounded">Audio Studio</span>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {navItemsAfter.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-accent text-accent-foreground font-semibold'
                      : 'hover:bg-accent hover:text-accent-foreground text-muted-foreground'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>


        <div className="pt-4 border-t border-border flex flex-col gap-2">
          <a
            href="#grievance"
            onClick={(e) => {
              onClose();
              if (location.pathname !== '/') {
                window.location.href = '/#grievance';
              } else {
                const target = document.querySelector('#grievance');
                if (target) {
                  if (window.__lenis) {
                    window.__lenis.scrollTo(target, { offset: -70 });
                  } else {
                    target.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }
            }}
            className="inline-flex w-full items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-10 px-4 py-2 cursor-pointer"
          >
            Report an Issue
          </a>
          <p className="text-[11px] text-muted-foreground text-center">Dial 981 for Emergency Municipal Hotline</p>
        </div>
      </div>
    </>
  );
}
