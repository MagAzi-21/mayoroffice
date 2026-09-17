import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function LatestNews() {
  const containerRef = useScrollReveal({
    selector: '.news-card',
    distance: 25,
    stagger: 0.1,
  });

  const newsItems = [
    {
      id: 1,
      category: 'International',
      date: 'March 2026',
      title: 'Mayor Etagegn Hailemariam Sisay Selected for AMALI 2026 Fellowship',
      description:
        'The African Mayoral Leadership Initiative welcomes Mayor Etagegn to its 4th cohort, focusing on climate resilience and municipal finance innovation.',
      img: '/img/blog-3.jpg',
      alt: 'AMALI 2026 Cohort',
      link: '/news#amali',
    },
    {
      id: 2,
      category: 'Environment',
      date: 'February 2026',
      title: 'Launch of Mount Damota Watershed & Green Shield Initiative',
      description:
        'Mobilizing 15,000 volunteers and community elders to protect vital catchment zones, combating soil erosion and securing urban reservoirs.',
      img: '/img/carousel-1.jpg',
      alt: 'Mount Damota Watershed',
      link: '/news#damota',
    },
    {
      id: 3,
      category: 'Governance',
      date: 'January 2026',
      title: 'Keynote Address: Digitalizing Municipal Revenues & Trade Permits',
      description:
        'Delivering transparent online fee collection to eradicate middleman delays and boost municipal capital reinvestment in local schools and clinics.',
      img: '/img/blog-1.jpg',
      alt: 'Digital Revenue System',
      link: '/news#digital',
    },
  ];

  return (
    <section ref={containerRef} className="border-b border-border/40 py-16 md:py-24 bg-muted/20">
      <div className="container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-3 text-center mb-12">
          <span className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold bg-secondary text-secondary-foreground">
            Media Centre
          </span>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-foreground">
            Latest Communiqués & Mayoral Speeches
          </h2>
          <p className="max-w-[700px] text-muted-foreground text-sm sm:text-base leading-relaxed">
            Official statements, regional development summits, and AMALI 2026 international engagements.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {newsItems.map((news) => (
            <div
              key={news.id}
              className="news-card rounded-xl border border-border bg-card text-card-foreground shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-md hover:-translate-y-1"
            >
              <div className="aspect-video w-full bg-muted overflow-hidden">
                <img
                  src={news.img}
                  alt={news.alt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{news.category}</span>
                    <span>{news.date}</span>
                  </div>
                  <h4 className="text-base font-bold tracking-tight text-foreground leading-snug">
                    {news.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {news.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-border/40">
                  <Link
                    to={news.link}
                    className="inline-flex items-center text-xs font-medium text-foreground hover:underline gap-1"
                  >
                    Read statement <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
