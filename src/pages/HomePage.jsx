import React from 'react';
import Hero from '../components/home/Hero';
import Marquee from '../components/ui/Marquee';
import KpiMetrics from '../components/home/KpiMetrics';
import GifaataaSpotlight from '../components/home/GifaataaSpotlight';
import ExecutiveMessage from '../components/home/ExecutiveMessage';
import StrategicPillars from '../components/home/StrategicPillars';
import ProjectsTracker from '../components/home/ProjectsTracker';
import SevenGatesCorridors from '../components/home/SevenGatesCorridors';
import GrievanceSection from '../components/home/GrievanceSection';
import LatestNews from '../components/home/LatestNews';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <KpiMetrics />
      <GifaataaSpotlight />
      <ExecutiveMessage />
      <StrategicPillars />
      <ProjectsTracker />
      <SevenGatesCorridors />
      <GrievanceSection />
      <LatestNews />
    </>
  );
}
