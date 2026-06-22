import React, { useState, useEffect, useRef } from 'react';
import Hero from './Hero';
import Curriculum from './Curriculum';
import VideoSection from './VideoSection';

const RajLanding = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
        containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      }
    };

    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background selection:bg-primary/30 selection:text-primary overflow-x-hidden"
      style={{
        '--mouse-x': '0px',
        '--mouse-y': '0px',
      } as React.CSSProperties}
    >
      {/* Global Cinematic Background */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 opacity-20"
        style={{
          background: `radial-gradient(600px at var(--mouse-x) var(--mouse-y), hsl(var(--primary) / 0.15), transparent 80%)`
        }}
      />

      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-primary/10">
        <div
          className="h-full bg-primary shadow-glow transition-all duration-300 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <main className="relative z-10">
        <Hero />
        <VideoSection />
        <Curriculum />

        {/* Call to Action Footer */}
        <section className="py-24 border-t border-primary/10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.01]" />
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter bg-clip-text text-transparent bg-gradient-hero">
              Elevate Your Design Journey
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Join the next generation of digital architects. Enrollment for the 2024 UI/UX design cohort is now open.
            </p>
            <div className="p-[1px] rounded-full bg-gradient-to-r from-primary/50 to-transparent w-fit mx-auto">
              <button className="px-12 py-5 rounded-full bg-background hover:bg-muted transition-colors text-xl font-bold">
                Apply Now
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-primary/5 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            © 2024 Raj Multimedia Education. All Rights Reserved. Designed for Excellence.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
