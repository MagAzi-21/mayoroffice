import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Hammer,
  ChevronRight,
  Banknote,
  GitCommit,
  Droplet,
  CheckCircle2,
  Award,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState('all');

  const containerRef = useScrollReveal({
    selector: '.project-card',
    distance: 25,
    stagger: 0.08,
  });

  const projects = [
    {
      id: 1,
      category: 'culture',
      categoryLabel: 'Heritage & Culture',
      title: 'Wolaita Cultural Village & Gifaataa Amphitheatre',
      cost: 'ETB 95M',
      desc: 'Flagship 12,000-seat open-air amphitheatre, living ethnographic museum, and 24 traditional Dinguza handloom artisan workshops situated at the scenic Mount Damota foothills.',
      progress: 45,
      status: 'Under Construction • 45%',
      img: '/img/cultural-village.jpg',
      badge: 'UNESCO Capital Project',
      location: 'Damota Foothills',
      contractor: 'South Heritage Construction',
      link: '/culture',
      linkLabel: 'Cultural Dossier',
    },
    {
      id: 2,
      category: 'corridors',
      categoryLabel: 'Corridors & Roads',
      title: 'Tona Roundabout to Seven Gates Corridor',
      cost: 'ETB 185M',
      desc: 'Dual-carriage asphalt expansion equipped with covered stormwater channels, solar-powered LED streetlighting, and tree-lined pedestrian sidewalks.',
      progress: 82,
      status: 'Ongoing • 82%',
      img: '/img/blog-1.jpg',
      location: 'Mehal & Arada Sub-Cities',
      contractor: 'Sodo Roads Ent.',
    },
    {
      id: 3,
      category: 'water',
      categoryLabel: 'Water & Sanitation',
      title: 'Mount Damota Gravity Water Reservoir',
      cost: 'ETB 240M',
      desc: 'High-capacity reinforced gravity reservoir feeding 40,000 m³ daily clean drinking water to high-density sub-cities without relying on expensive pumping fuels.',
      progress: 68,
      status: 'Ongoing • 68%',
      img: '/img/carousel-2.jpg',
      location: 'Damota Slopes & Wards',
      contractor: 'Regional Water Works',
    },
    {
      id: 4,
      category: 'markets',
      categoryLabel: 'Markets & Trade',
      title: 'Sodo Central Modern Marketplace & Women Pavilion',
      cost: 'ETB 110M',
      desc: '1,200 sheltered trade stalls, digital scales, sanitation blocks, and dedicated cooperative cold storage spaces providing women merchants safe commercial infrastructure.',
      progress: 100,
      status: 'Commissioned • 100%',
      img: '/img/blog-2.jpg',
      location: 'Mercato Sub-City',
      contractor: 'Municipal Trade Bureau',
    },
    {
      id: 5,
      category: 'social',
      categoryLabel: 'Social & Tech',
      title: 'Wolaita Sodo Youth Tech & Incubation Hub',
      cost: 'ETB 65M',
      desc: 'High-speed fiber connectivity, co-working labs, hardware repair suites, and coding bootcamps operating in partnership with Wolaita Sodo University.',
      progress: 75,
      status: 'Ongoing • 75%',
      img: '/img/blog-3.jpg',
      location: 'University Transit Arc',
      contractor: 'Ethio-Telecom & WSU',
    },
    {
      id: 6,
      category: 'corridors',
      categoryLabel: 'Corridors & Roads',
      title: 'Airport Expressway Logistics Artery',
      cost: 'ETB 145M',
      desc: 'Heavy-tonnage bypass linking industrial agro-processing clusters directly to Wolaita Sodo Airport for rapid regional transport.',
      progress: 55,
      status: 'Under Construction • 55%',
      img: '/img/carousel-1.jpg',
      location: 'South Aviation Gate',
      contractor: 'Federal Roads Authority',
    },
  ];

  const filteredProjects =
    activeTab === 'all'
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <div ref={containerRef}>
      {/* Page Hero Banner */}
      <section className="border-b border-border/40 bg-muted/20 py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-muted-foreground shadow-sm">
                <Hammer className="h-3.5 w-3.5 text-primary" />
                Open Municipal Transparency
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
                Capital Projects & Infrastructure Tracker
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Track progress, budgets, engineering milestones, and public delivery across Wolaita Sodo's flagship urban transformation projects.
              </p>
            </div>
            <div className="flex items-center text-xs text-muted-foreground self-start md:self-auto">
              <ol className="inline-flex items-center space-x-1 md:space-x-2">
                <li className="inline-flex items-center">
                  <Link to="/" className="hover:text-foreground transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <div className="flex items-center">
                    <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="ml-1 md:ml-2 font-medium text-foreground">Projects Tracker</span>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Capital Metrics Overview */}
      <section className="border-b border-border/40 bg-background py-8">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Banknote className="h-3.5 w-3.5 text-primary" /> Total Capital Outlay
              </span>
              <p className="text-2xl font-bold tracking-tight text-foreground">ETB 1.2B+</p>
              <span className="text-[11px] text-muted-foreground">Committed municipal portfolio</span>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <GitCommit className="h-3.5 w-3.5 text-primary" /> Arterial Network
              </span>
              <p className="text-2xl font-bold tracking-tight text-foreground">84+ km</p>
              <span className="text-[11px] text-muted-foreground">Dual asphalt & drainage corridors</span>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <Droplet className="h-3.5 w-3.5 text-primary" /> Clean Water Added
              </span>
              <p className="text-2xl font-bold tracking-tight text-foreground">40,000 m³</p>
              <span className="text-[11px] text-muted-foreground">Daily gravity distribution</span>
            </div>
            <div className="rounded-xl border border-border bg-card p-5 space-y-1 shadow-sm">
              <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Phase II Delivery
              </span>
              <p className="text-2xl font-bold tracking-tight text-foreground">82%</p>
              <span className="text-[11px] text-muted-foreground">Average milestone completion</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-12 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Filter Controls Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-border/50">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                Municipal Capital Works
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Select a category to filter active infrastructure initiatives
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="w-full sm:w-auto overflow-x-auto no-scrollbar py-1 -mx-4 px-4 sm:mx-0 sm:px-0">
              <div className="inline-flex h-10 items-center rounded-xl bg-muted/80 backdrop-blur border border-border/50 p-1 text-muted-foreground min-w-max shadow-sm">
                {[
                  { key: 'all', label: 'All Works' },
                  { key: 'corridors', label: 'Seven Gates Corridors' },
                  { key: 'water', label: 'Damota Water' },
                  { key: 'markets', label: 'Markets & Trade' },
                  { key: 'social', label: 'Social & Tech' },
                  { key: 'culture', label: 'Heritage & Culture' },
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p) => (
              <div
                key={p.id}
                className="project-card rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-48 w-full bg-muted overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center rounded-md bg-primary text-primary-foreground px-2.5 py-0.5 text-xs font-semibold shadow-sm">
                        {p.status}
                      </span>
                    </div>
                    {p.badge && (
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center rounded-md bg-black/75 backdrop-blur text-white px-2 py-0.5 text-[10px] font-medium gap-1 shadow-sm">
                          <Award className="h-3 w-3 text-amber-400" /> {p.badge}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-md border border-border px-2 py-0.5 text-[11px] font-medium bg-muted/40 text-foreground">
                        {p.categoryLabel}
                      </span>
                      <span className="text-xs font-semibold text-foreground">{p.cost}</span>
                    </div>
                    <h3 className="text-base font-bold text-foreground tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {p.desc}
                    </p>
                    {/* Progress Bar */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-[11px] text-muted-foreground">
                        <span>Milestone Progress</span>
                        <span className="font-semibold text-foreground">{p.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-500"
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-5 pt-3 border-t border-border/50 flex items-center justify-between text-xs text-muted-foreground mt-4">
                  <span className="text-[11px] flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-primary" /> {p.location}
                  </span>
                  {p.link ? (
                    <Link
                      to={p.link}
                      className="inline-flex items-center text-xs font-semibold text-primary hover:underline gap-1"
                    >
                      {p.linkLabel} <ArrowRight className="h-3 w-3" />
                    </Link>
                  ) : (
                    <span className="font-medium text-foreground">{p.contractor}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
