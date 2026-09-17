import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(options = {}) {
  const containerRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    // Staggered reveal for child cards / items
    const elements = containerRef.current.querySelectorAll(options.selector || '.reveal-item');
    if (elements.length > 0) {
      gsap.fromTo(
        elements,
        {
          opacity: 0,
          y: options.distance || 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: options.duration || 0.7,
          stagger: options.stagger || 0.08,
          ease: options.ease || 'power4.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: containerRef.current,
            start: options.start || 'top 85%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );
    }

    // Header / Title reveal
    const title = containerRef.current.querySelector(options.titleSelector || '.reveal-title');
    if (title) {
      gsap.fromTo(
        title,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: title,
            start: 'top 88%',
            toggleActions: 'play none none none',
            once: true,
          },
        }
      );
    }
  }, { scope: containerRef, dependencies: [options.selector] });

  return containerRef;
}
