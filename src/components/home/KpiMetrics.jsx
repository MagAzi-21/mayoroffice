import React from 'react';
import { Users, Route, Mountain, CheckCheck, Award } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function KpiMetrics() {
  const containerRef = useScrollReveal({
    selector: '.kpi-card',
    distance: 25,
    stagger: 0.08,
  });

  return (
    <section ref={containerRef} className="border-b border-border/40 py-12 bg-background">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {/* Metric 1 */}
          <div className="kpi-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <span className="text-sm font-medium text-muted-foreground">Total Population</span>
              <Users className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold tracking-tight">510,000+</div>
            <p className="text-xs text-muted-foreground mt-1">Residents & Metro Population</p>
          </div>

          {/* Metric 2 */}
          <div className="kpi-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <span className="text-sm font-medium text-muted-foreground">Corridors Upgraded</span>
              <Route className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold tracking-tight">84+ km</div>
            <p className="text-xs text-muted-foreground mt-1">Asphalt & Cobblestone Arterials</p>
          </div>

          {/* Metric 3 */}
          <div className="kpi-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <span className="text-sm font-medium text-muted-foreground">Eco-Watershed Sites</span>
              <Mountain className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold tracking-tight">42+</div>
            <p className="text-xs text-muted-foreground mt-1">Mount Damota Green Shield</p>
          </div>

          {/* Metric 4 */}
          <div className="kpi-card rounded-xl border border-border bg-card text-card-foreground shadow-sm p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <span className="text-sm font-medium text-muted-foreground">Digital Service Rate</span>
              <CheckCheck className="h-4 w-4 text-muted-foreground" />
            </div>
            <div className="text-2xl font-bold tracking-tight">98%</div>
            <p className="text-xs text-muted-foreground mt-1">Digital Trade & Land Delivery</p>
          </div>

          {/* Metric 5: UNESCO Global Heritage */}
          <div className="kpi-card rounded-xl border border-primary/30 bg-primary/5 text-card-foreground shadow-sm p-6 transition-all duration-300 hover:shadow-md hover:-translate-y-1">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <span className="text-sm font-medium text-primary">Global Heritage</span>
              <Award className="h-4 w-4 text-primary" />
            </div>
            <div className="text-2xl font-bold tracking-tight text-foreground">UNESCO 2025</div>
            <p className="text-xs text-muted-foreground mt-1">Gifaataa Festival Inscribed (Ref 02315)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
