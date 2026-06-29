import React, { useEffect, useRef } from 'react';
import Hero from './Hero';
import Curriculum from './Curriculum';
import VideoSection from './VideoSection';

const RajLanding = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      containerRef.current.style.setProperty('--mouse-x', `${clientX}px`);
      containerRef.current.style.setProperty('--mouse-y', `${clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-slate-950 text-white selection:bg-primary/30"
      style={{
        '--mouse-x': '0px',
        '--mouse-y': '0px',
      } as React.CSSProperties}
    >
      {/* Dynamic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),hsl(var(--primary)/0.15)_0%,transparent_50%)]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

        {/* Animated Scan Line */}
        <div className="scan-line animate-scan opacity-30" />
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-md border-b border-white/5">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary shadow-glow flex items-center justify-center font-bold text-lg">R</div>
            <span className="font-bold text-xl tracking-tight">Raj <span className="text-primary-glow">Multimedia</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#" className="hover:text-primary transition-smooth">Curriculum</a>
            <a href="#" className="hover:text-primary transition-smooth">Showcase</a>
            <a href="#" className="hover:text-primary transition-smooth">Admissions</a>
            <button className="bg-white/5 border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-smooth">
              Student Login
            </button>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero />
        <VideoSection />
        <Curriculum />
      </main>

      <footer className="relative z-10 py-12 border-t border-white/5">
        <div className="container px-6 text-center">
          <p className="text-white/40 text-sm">
            © 2024 Raj Multimedia Education. Next-Level Design Training.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
