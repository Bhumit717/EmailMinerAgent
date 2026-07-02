import React, { useEffect, useRef } from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';
import { Separator } from '@/components/ui/separator';

export const RajLanding = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth) * 100;
      const y = (clientY / window.innerHeight) * 100;
      containerRef.current.style.setProperty('--mouse-x', `${x}%`);
      containerRef.current.style.setProperty('--mouse-y', `${y}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-slate-950 text-white selection:bg-primary/30 selection:text-primary-glow relative overflow-hidden"
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '50%',
      } as React.CSSProperties}
    >
      {/* Global Cinematic Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), hsl(var(--primary)) 0%, transparent 40%)',
          }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />

        {/* Scanning Line Effect */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-primary/20 shadow-[0_0_15px_hsl(var(--primary))] animate-scan pointer-events-none" />
      </div>

      <main className="relative z-10">
        <Hero />
        <Separator className="bg-white/5 max-w-7xl mx-auto" />
        <VideoSection />
        <Separator className="bg-white/5 max-w-7xl mx-auto" />
        <Curriculum />
      </main>

      <footer className="py-12 px-6 border-t border-white/5 bg-slate-950 relative z-10">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-2xl font-bold tracking-tighter mb-2">
              RAJ MULTIMEDIA <span className="text-primary">EDUCATION</span>
            </div>
            <p className="text-slate-500 text-sm">Empowering the next generation of designers.</p>
          </div>
          <div className="flex gap-8 text-sm text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">Courses</a>
            <a href="#" className="hover:text-primary transition-colors">Success Stories</a>
            <a href="#" className="hover:text-primary transition-colors">About Us</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
        <div className="container mx-auto mt-8 pt-8 border-t border-white/5 text-center text-xs text-slate-600">
          © {new Date().getFullYear()} Raj Multimedia Education. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
