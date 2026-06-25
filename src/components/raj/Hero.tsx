import React, { useEffect, useRef, useState } from 'react';
import { Button } from "@/components/ui/button";
import { ChevronRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-slate-950 text-white pt-20 px-6"
      style={{
        '--mouse-x': `${mousePos.x}px`,
        '--mouse-y': `${mousePos.y}px`,
      } as React.CSSProperties}
    >
      {/* Animated Scan Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-primary/20 animate-scan pointer-events-none z-10" />

      {/* Radial Mouse Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-500"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), hsl(var(--primary) / 0.15), transparent 80%)`
        }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="relative z-20 max-w-4xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary animate-reveal opacity-0" style={{ animationDelay: '0.2s' }}>
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium tracking-wide">Next Generation UI/UX Education</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-reveal opacity-0" style={{ animationDelay: '0.4s' }}>
          Master the Art of <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-glow to-primary text-glow">
            Digital Experiences
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto animate-reveal opacity-0 leading-relaxed" style={{ animationDelay: '0.6s' }}>
          Elevate your design career with Raj Multimedia Education. Industry-leading UI/UX training designed for the future of digital product design.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 animate-reveal opacity-0 pt-4" style={{ animationDelay: '0.8s' }}>
          <Button size="lg" className="h-12 px-8 text-base font-semibold transition-bounce hover:scale-105 shadow-glow">
            Start Your Journey
            <ChevronRight className="ml-2 w-4 h-4" />
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold border-white/10 bg-white/5 hover:bg-white/10 transition-smooth">
            View Curriculum
          </Button>
        </div>
      </div>

      {/* Background Cinematic Elements */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-glow/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
    </section>
  );
};
