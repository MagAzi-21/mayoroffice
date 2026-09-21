import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Landmark,
  Sun,
  Moon,
  MessageSquarePlus,
  Menu,
  ChevronDown,
  Sparkles,
  Award,
  Headphones,
  BookOpen,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function Navbar({ onOpenMobileMenu }) {
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();
  const magneticButtonRef = useMagnetic(0.25);

  const [isCultureOpen, setIsCultureOpen] = useState(false);
  const timeoutRef = useRef(null);

  // Close dropdown on route change
  useEffect(() => {
    setIsCultureOpen(false);
  }, [location.pathname]);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsCultureOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsCultureOpen(false);
    }, 150);
  };

  const navItemsBefore = [
    { label: 'Home', path: '/' },
    { label: 'The Mayor', path: '/about' },
    { label: 'Cabinet', path: '/team' },
    { label: 'Vision & Pillars', path: '/vision' },
    { label: 'Projects', path: '/projects' },
  ];

  const navItemsAfter = [
    { label: 'Citizen Hub', path: '/citizen-hub' },
    { label: 'Media', path: '/news' },
    { label: 'Contact', path: '/contact' },
  ];

  const isCultureActive =
    location.pathname === '/culture' ||
    location.pathname === '/gifaataa' ||
    location.pathname === '/learn-wolaytta' ||
    location.pathname === '/language';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-5 xl:gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md shrink-0"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-sm">
              <Landmark className="h-4 w-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-foreground leading-none">Office of the Mayor</span>
              <span className="text-[10px] font-medium text-muted-foreground tracking-wider uppercase mt-0.5">Wolaita Sodo City</span>
            </div>
          </Link>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {navItemsBefore.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`transition-colors hover:text-foreground ${
                    isActive ? 'text-foreground font-semibold' : 'text-foreground/70'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Slide-Down Culture Dropdown Menu */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <button
                type="button"
                onClick={() => setIsCultureOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1 transition-colors hover:text-foreground py-2 focus:outline-none ${
                  isCultureActive ? 'text-foreground font-semibold' : 'text-foreground/70'
                }`}
                aria-expanded={isCultureOpen}
              >
                <span>Culture</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isCultureOpen ? 'rotate-180 text-foreground' : 'text-muted-foreground'
                  }`}
                />
              </button>

              {/* Slide-Down Dropdown Menu Panel (shadcn/ui popover aesthetic) */}
              {isCultureOpen && (
                <div
                  className="absolute top-full left-0 pt-2 w-80 z-50 animate-in fade-in-0 slide-in-from-top-2 duration-200"
                >
                  <div className="rounded-xl border border-border/80 bg-popover/95 backdrop-blur-md p-2 text-popover-foreground shadow-xl ring-1 ring-black/5">
                    {/* Item 1: Gifaataa Festival */}
                    <Link
                      to="/culture"
                      onClick={() => setIsCultureOpen(false)}
                      className={`group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted ${
                        location.pathname === '/culture' ? 'bg-muted/80' : ''
                      }`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B91C1C]/10 text-[#B91C1C] border border-[#B91C1C]/20 group-hover:scale-105 transition-transform">
                        <Award className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-foreground">Gifaataa Festival</span>
                          <span className="text-[10px] font-semibold text-[#B91C1C] bg-[#B91C1C]/10 px-1.5 py-0.2 rounded">
                            UNESCO
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          The Bridge from Darkness to Light: 2026 calendar, Bacho banquet &amp; rites.
                        </p>
                      </div>
                    </Link>

                    {/* Item 2: Wolayttatto Language Lab */}
                    <Link
                      to="/learn-wolaytta"
                      onClick={() => setIsCultureOpen(false)}
                      className={`group flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-muted ${
                        location.pathname === '/learn-wolaytta' ? 'bg-muted/80' : ''
                      }`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B4632]/10 text-[#0B4632] border border-[#0B4632]/20 group-hover:scale-105 transition-transform">
                        <Headphones className="h-4 w-4" />
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-foreground">Language Hub</span>
                          <span className="text-[10px] font-semibold text-[#DDA10C] bg-[#DDA10C]/15 px-1.5 py-0.2 rounded border border-[#DDA10C]/30">
                            Audio Studio
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-snug">
                          Learn spoken Wolayttatto expressions guided by cultural mentors.
                        </p>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navItemsAfter.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`transition-colors hover:text-foreground ${
                    isActive ? 'text-foreground font-semibold' : 'text-foreground/70'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>


        {/* Right Actions (CTA + Theme Toggle + Mobile Menu Trigger) */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9 border border-input bg-background cursor-pointer"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400 transition-transform hover:rotate-45" />
            ) : (
              <Moon className="h-4 w-4 text-foreground transition-transform hover:-rotate-12" />
            )}
          </button>

          {/* CTA Button with Magnetic Hover */}
          <a
            ref={magneticButtonRef}
            href="#grievance"
            onClick={(e) => {
              if (location.pathname !== '/') {
                // Navigate home first if not on home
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
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 shadow gap-1.5 cursor-pointer"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            Report an Issue
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open mobile menu"
            className="inline-flex md:hidden items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground h-9 w-9 border border-input bg-background cursor-pointer"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
