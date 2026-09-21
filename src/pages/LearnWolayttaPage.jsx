import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Award, Headphones, BookOpen, ArrowLeft } from 'lucide-react';
import LearnWolayttatto from '../components/LearnWolayttatto';

export default function LearnWolayttaPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Top Civic Breadcrumb Header */}
      <div className="border-b border-border/40 bg-muted/20 py-6 md:py-8">
        <div className="container px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
            <Link to="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/culture" className="hover:text-foreground transition-colors">
              Culture & Heritage
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-primary font-semibold">Learn Wolayttatto</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-[#0B4632] text-white gap-1.5">
              <Headphones className="h-3.5 w-3.5" />
              Interactive Audio Studio
            </span>
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-[#DDA10C]/15 text-[#DDA10C] border-[#DDA10C]/30">
              Cultural Persona Mentorship
            </span>
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
              6 Core Expressions
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Spoken Wolayttatto Micro-Learning Lab
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mt-1 leading-relaxed">
            Choose your cultural guide, hear native pronunciations with dynamic audio wave visualizers, and master essential civic & festival vocabulary.
          </p>
        </div>
      </div>

      {/* Main Interactive Component */}
      <div className="flex-grow">
        <LearnWolayttatto onBackToCulture={() => navigate('/culture')} />
      </div>
    </div>
  );
}
