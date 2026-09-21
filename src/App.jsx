import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { useLenisSmoothScroll } from './hooks/useLenisSmoothScroll';
import Layout from './components/layout/Layout';

// Pages
import HomePage from './pages/HomePage';
import AboutMayorPage from './pages/AboutMayorPage';
import CabinetPage from './pages/CabinetPage';
import VisionPage from './pages/VisionPage';
import ProjectsPage from './pages/ProjectsPage';
import CulturePage from './pages/CulturePage';
import CitizenHubPage from './pages/CitizenHubPage';
import MediaNewsPage from './pages/MediaNewsPage';
import ContactPage from './pages/ContactPage';
import LearnWolayttaPage from './pages/LearnWolayttaPage';

// Scroll to top or anchor on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

function MainApp() {
  // Initialize Lenis smooth scroll synced with GSAP
  useLenisSmoothScroll();

  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutMayorPage />} />
          <Route path="/cabinet" element={<CabinetPage />} />
          <Route path="/team" element={<CabinetPage />} />
          <Route path="/vision" element={<VisionPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/culture" element={<CulturePage />} />
          <Route path="/gifaataa" element={<CulturePage />} />
          <Route path="/learn-wolaytta" element={<LearnWolayttaPage />} />
          <Route path="/language" element={<LearnWolayttaPage />} />
          <Route path="/citizen-hub" element={<CitizenHubPage />} />
          <Route path="/news" element={<MediaNewsPage />} />
          <Route path="/blog" element={<MediaNewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/service" element={<VisionPage />} />
          {/* Fallback to Home */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </Router>
  );
}


export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}
