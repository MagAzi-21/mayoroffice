import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layers } from 'lucide-react';

export default function ProjectsTracker() {
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    {
      id: 1,
      category: 'mobility',
      categoryLabel: 'Urban Mobility',
      title: 'Tona Roundabout to Seven Gates Corridor',
      description:
        'Dual carriage asphalt corridor with modern stormwater drainage, LED streetlights, and dedicated pedestrian walkways.',
      img: '/img/blog-1.jpg',
      alt: 'Seven Gates Arterial Asphalt Corridor',
      status: 'Ongoing • 82%',
      progress: 82,
      progressColor: 'bg-primary',
      eta: 'Est. Dec 2026',
      cost: 'ETB 185M',
      badgeClass: 'border-border/80 bg-background/90 text-foreground',
    },
    {
      id: 2,
      category: 'water',
      categoryLabel: 'Water & Sanitation',
      title: 'Mount Damota High-Gravity Reservoir',
      description:
        'Gravity-fed clean potable water expansion adding 40,000 m³ daily capacity to underserviced sub-cities.',
      img: '/img/carousel-2.jpg',
      alt: 'Mount Damota High-Gravity Reservoir',
      status: 'Ongoing • 68%',
      progress: 68,
      progressColor: 'bg-primary',
      eta: 'Est. Mid 2027',
      cost: 'ETB 240M',
      badgeClass: 'border-border/80 bg-background/90 text-foreground',
    },
    {
      id: 3,
      category: 'commerce',
      categoryLabel: 'Trade & Commerce',
      title: 'Sodo Central Marketplace & Women Pavilion',
      description:
        'Modern organized trading stalls providing sheltered, secure, and sanitary commercial space for 1,200+ local merchants.',
      img: '/img/blog-2.jpg',
      alt: 'Sodo Central Modern Marketplace',
      status: 'Completed • 100%',
      progress: 100,
      progressColor: 'bg-emerald-600 dark:bg-emerald-500',
      eta: 'Commissioned',
      cost: 'ETB 110M',
      badgeClass: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    },
  ];

  const filteredProjects =
    activeTab === 'all'
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <section className="border-b border-border/40 py-16 md:py-24 bg-muted/20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="inline-flex items-center rounded-md border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground mb-2">
              Capital Development
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Flagship Municipal Projects Tracker
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Live status of capital investments across infrastructure, water, and commerce.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 shadow-sm gap-2"
          >
            <Layers className="h-4 w-4" />
            View All Projects
          </Link>
        </div>

        {/* TabsList Filter Buttons */}
        <div className="relative w-full mb-8">
          <div className="w-full overflow-x-auto no-scrollbar py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div className="inline-flex h-10 items-center rounded-xl bg-muted/80 backdrop-blur border border-border/50 p-1 text-muted-foreground min-w-max shadow-sm">
              {[
                { key: 'all', label: 'All Projects' },
                { key: 'mobility', label: 'Urban Mobility' },
                { key: 'water', label: 'Water & Sanitation' },
                { key: 'commerce', label: 'Trade & Commerce' },
              ].map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={(e) => {
                      setActiveTab(tab.key);
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center',
                      });
                    }}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0 ${
                      isActive
                        ? 'bg-background text-foreground shadow-sm font-semibold'
                        : 'text-muted-foreground hover:text-foreground hover:bg-background/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="relative aspect-video w-full bg-muted">
                <img
                  src={project.img}
                  alt={project.alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <span
                  className={`absolute top-3 right-3 inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold backdrop-blur ${project.badgeClass}`}
                >
                  {project.status}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {project.categoryLabel}
                  </span>
                  <h4 className="text-lg font-bold tracking-tight text-foreground mt-1">
                    {project.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Progress</span>
                    <span className="font-medium text-foreground">{project.progress}%</span>
                  </div>
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={`h-full ${project.progressColor} transition-all duration-500 rounded-full`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/40">
                    <span>{project.eta}</span>
                    <span className="font-bold text-foreground">{project.cost}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
