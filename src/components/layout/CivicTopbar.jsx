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
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="civic-topbar relative z-[60] border-b border-border/40 bg-muted/40 text-muted-foreground text-xs py-2 px-4 sm:px-6 lg:px-8">
      <div className="container flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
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
        <div className="flex items-center gap-4 text-xs">
          <span className="inline-flex items-center gap-1">
            <Phone className="h-3 w-3 text-muted-foreground" />
            Hotline: <strong className="font-semibold text-foreground">981</strong> / +251 46 551 2100
          </span>
          <span className="text-border">|</span>
          <div className="relative" ref={langMenuRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="inline-flex items-center gap-1 rounded-md border border-input bg-background px-2 py-0.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <Globe className="h-3 w-3" />
              <span>English (EN)</span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>
            {isLangOpen && (
              <div className="dropdown-content absolute right-0 mt-1 w-36 rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-xl z-[70]">
                <button
                  type="button"
                  onClick={() => setIsLangOpen(false)}
                  className="w-full text-left block rounded-sm px-2 py-1.5 text-xs font-medium bg-accent text-accent-foreground"
                >
                  English (EN)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert('የአማርኛ ስሪት በዝግጅት ላይ ነው። (Amharic translation in preparation)');
                    setIsLangOpen(false);
                  }}
                  className="w-full text-left block rounded-sm px-2 py-1.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground"
                >
                  አማርኛ (AM)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert('Wolaitta Dootta birshoy giigidaasin dees. (Wolayttatto in preparation)');
                    setIsLangOpen(false);
                  }}
                  className="w-full text-left block rounded-sm px-2 py-1.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground"
                >
                  Wolayttatto (WAL)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
