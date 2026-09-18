import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Landmark, X } from 'lucide-react';

export default function MobileSheet({ isOpen, onClose }) {
  const location = useLocation();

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

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'The Mayor', path: '/about' },
    { label: 'Executive Cabinet', path: '/team' },
    { label: 'Vision & Pillars', path: '/vision' },
    { label: 'Projects', path: '/projects' },
    { label: 'Culture (Gifaataa)', path: '/culture' },
    { label: 'Citizen Hub', path: '/citizen-hub' },
    { label: 'Media & Speeches', path: '/news' },
    { label: 'Contact', path: '/contact' },
  ];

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

          <nav className="flex flex-col gap-2 py-6 text-sm font-medium">
            {navItems.map((item) => {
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
