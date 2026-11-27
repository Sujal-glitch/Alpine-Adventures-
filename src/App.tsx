import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_CIRCUITS } from './data/circuits';
import { CircuitPackage, RegionFilter, RegionKey } from './utils/tripPlanner';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TripEstimator } from './components/TripEstimator';
import { CircuitCatalog } from './components/CircuitCatalog';
import { ItineraryDrawer } from './components/ItineraryDrawer';
import { ReviewsSection } from './components/ReviewsSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const hasInteractedWithFilter = useRef(false);
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('sikkim');
  const [selectedCircuit, setSelectedCircuit] = useState<CircuitPackage | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Staggered entrance reveal on hero headline, route strip & actions
      gsap.from('.hero-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // Subtle scroll-linked parallax on hero Himalayan image
      gsap.to('.hero-parallax-img', {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      // ScrollTrigger stagger on initial package cards
      gsap.from('.reveal-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#circuits',
          start: 'top 88%',
          once: true,
        },
      });

      // ScrollTrigger stagger on review cards
      gsap.from('.review-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#reviews',
          start: 'top 88%',
          once: true,
        },
      });

      // ScrollTrigger stagger on trust strip pillars
      gsap.from('.trust-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#how-we-work',
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Subtle entrance when switching circuit region tabs
  useEffect(() => {
    if (!hasInteractedWithFilter.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reveal-card',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, [activeRegion]);

  const handleSelectRegion = (region: RegionFilter) => {
    hasInteractedWithFilter.current = true;
    setActiveRegion(region);
  };

  const handleJumpToRegion = (region: RegionKey) => {
    hasInteractedWithFilter.current = true;
    setActiveRegion(region);
    const el = document.getElementById('circuits');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div ref={rootRef} className="min-h-screen bg-[#F7FAF8] text-[#162620]">
      <Navbar />
      <main>
        <HeroSection />
        <TripEstimator onJumpToRegion={handleJumpToRegion} />
        <CircuitCatalog
          circuits={ALL_CIRCUITS}
          activeRegion={activeRegion}
          onSelectRegion={handleSelectRegion}
          onOpenCircuit={setSelectedCircuit}
        />
        <ReviewsSection />
        <HowWeWorkSection />
      </main>
      <Footer />
      <ItineraryDrawer
        circuit={selectedCircuit}
        onClose={() => setSelectedCircuit(null)}
      />
    </div>
  );
}
