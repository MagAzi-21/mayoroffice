import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import CivicTopbar from './CivicTopbar';
import Navbar from './Navbar';
import MobileSheet from './MobileSheet';
import Footer from './Footer';

export default function Layout({ children }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 120) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground flex flex-col justify-between">
      <div>
        <CivicTopbar />
        <Navbar onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
        <MobileSheet isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
        <main>{children}</main>
      </div>
      <Footer />

      {/* Back to Top Floating Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-ring cursor-pointer"
        >
          <ChevronUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
