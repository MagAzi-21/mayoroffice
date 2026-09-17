import React from 'react';
import { Link } from 'react-router-dom';
import { Building, UserCheck, Mail } from 'lucide-react';
import { useMagnetic } from '../../hooks/useMagnetic';

export default function ExecutiveMessage() {
  const magneticButtonRef = useMagnetic(0.2);

  return (
    <section className="border-b border-border/40 py-16 md:py-24 bg-muted/30">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Image Card Left */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-border bg-card shadow-sm overflow-hidden">
              <div className="relative aspect-video lg:aspect-[4/3] w-full bg-muted">
                <img
                  src="/img/team-2.jpg"
                  alt="Wolaita Sodo City Hall"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-lg border border-border/80 bg-background/90 p-3 backdrop-blur shadow-sm flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <Building className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold tracking-tight leading-none text-foreground">
                      Wolaita Sodo City Hall
                    </h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Administrative Heart of Wolaita Zone</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Message Content Right */}
          <div className="flex flex-col items-start gap-4 lg:col-span-7">
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
              Executive Message
            </span>

            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              "A Crossroads of History, Energy & Entrepreneurial Transformation"
            </h2>

            {/* Blockquote */}
            <blockquote className="border-l-2 border-primary pl-4 text-muted-foreground italic text-base sm:text-lg leading-relaxed my-2">
              "Welcome to the official portal of Wolaita Sodo City. Our city is a crossroads of history, energy, and entrepreneurial spirit. As we implement our urban transformation agenda, my administration is committed to accountable service delivery, expanding opportunity for our youth and women, upgrading municipal infrastructure, and making Sodo a model of green urban resilience in South Ethiopia."
            </blockquote>

            {/* Author Meta */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-foreground font-bold text-sm">
                EH
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">Mayor Etagegn Hailemariam Sisay</div>
                <div className="text-xs text-muted-foreground">Mayor of Wolaita Sodo City Administration • AMALI 2026</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                ref={magneticButtonRef}
                to="/about"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2 gap-2"
              >
                <UserCheck className="h-4 w-4" />
                Read Full Mayoral Biography
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 shadow-sm gap-2"
              >
                <Mail className="h-4 w-4" />
                Contact Mayor's Office
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
