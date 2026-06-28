import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = ((e.clientX - left) / width) * 100;
      const y = ((e.clientY - top) / height) * 100;
      containerRef.current.style.setProperty('--mouse-x', `${x}%`);
      containerRef.current.style.setProperty('--mouse-y', `${y}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-slate-950 text-white px-4"
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '50%',
      } as React.CSSProperties}
    >
      {/* Cinematic Background Effects */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-20 transition-opacity duration-1000"
          style={{
            background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), hsl(var(--primary)) 0%, transparent 40%)',
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#020617_80%)]" />
        <div className="absolute inset-0 bg-grid-slate-900/[0.2] bg-[bottom_1px_center] [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

        {/* Animated Scan Line */}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 animate-reveal">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium animate-float">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span>Next-Level UI/UX Training</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent leading-tight">
          Master the Art of <br />
          <span className="text-primary text-glow">Visual Storytelling</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 font-light">
          Join Raj Multimedia Education and transform your creative vision into professional
          UI/UX design excellence. Learn from industry experts today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white shadow-glow transition-bounce">
            Get Started
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" className="rounded-full px-8 border-white/10 hover:bg-white/5 text-white">
            View Curriculum
          </Button>
        </div>
      </div>
    </section>
  );
};
