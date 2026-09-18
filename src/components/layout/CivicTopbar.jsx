import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Landmark, Award, Phone, Globe, ChevronDown } from 'lucide-react';

export default function CivicTopbar() {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langMenuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
    }
    function handleScroll() {
      setIsLangOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="civic-topbar relative z-50 border-b border-border/40 bg-muted/40 text-muted-foreground text-xs py-1.5 px-4 sm:px-6 lg:px-8">
      <div className="container flex items-center justify-between">
        {/* Desktop / Tablet Branding (hidden on mobile) */}
        <div className="hidden sm:flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Landmark className="h-3.5 w-3.5 text-primary" />
            Office of the Mayor
          </span>
          <span className="text-border">|</span>
          <span>Wolaita Sodo City Administration</span>
          <span className="hidden md:inline text-border">|</span>
          <span className="hidden md:inline-flex items-center rounded-md border border-border px-2 py-0.5 text-[11px] font-medium bg-background text-foreground">
            AMALI 2026 Fellow
          </span>
          <span className="hidden md:inline text-border">|</span>
          <Link
            to="/culture"
            className="hidden lg:inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary hover:bg-primary/20 transition-colors"
          >
            <Award className="h-3 w-3" />
            UNESCO 2025 (Gifaataa)
          </Link>
        </div>

        {/* Hotline & Language Selector (on mobile: full width, spaced between) */}
        <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4 w-full sm:w-auto text-xs">
          <a
            href="tel:981"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>
              Hotline: <strong className="font-semibold text-foreground">981</strong>
              <span className="hidden min-[360px]:inline text-muted-foreground"> / +251 46 551 2100</span>
            </span>
          </a>

          <div className="flex items-center gap-2">
            <span className="text-border hidden sm:inline">|</span>
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-2.5 py-1 text-xs font-medium hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring shadow-xs cursor-pointer whitespace-nowrap"
              >
                <Globe className="h-3 w-3 text-muted-foreground" />
                <span>English (EN)</span>
                <ChevronDown className="h-3 w-3 text-muted-foreground transition-transform" />
              </button>
              {isLangOpen && (
                <div className="dropdown-content absolute right-0 mt-1 w-36 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-xl z-40">
                  <button
                    type="button"
                    onClick={() => setIsLangOpen(false)}
                    className="w-full text-left block rounded-sm px-2 py-1.5 text-xs font-medium bg-accent text-accent-foreground cursor-pointer"
                  >
                    English (EN)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      alert('አማርኛ በዝግጅት ላይ ነው። (Amharic translation in preparation)');
                      setIsLangOpen(false);
                    }}
                    className="w-full text-left block rounded-sm px-2 py-1.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    አማርኛ (AM)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      alert('Wolaitta Doonay giigidii dees. (Wolayttatto in preparation)');
                      setIsLangOpen(false);
                    }}
                    className="w-full text-left block rounded-sm px-2 py-1.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground cursor-pointer"
                  >
                    Wolayttatto (WAL)
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
