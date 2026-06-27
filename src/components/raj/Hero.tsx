import React, { useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Play } from 'lucide-react';

export const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        containerRef.current.style.setProperty('--mouse-x', `${x}px`);
        containerRef.current.style.setProperty('--mouse-y', `${y}px`);
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 text-white"
    >
      {/* Cinematic Mouse Follow Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 opacity-50"
        style={{
          background: `radial-gradient(circle 400px at var(--mouse-x, 50%) var(--mouse-y, 50%), hsl(var(--primary) / 0.15), transparent 80%)`
        } as React.CSSProperties}
      />

      {/* Scan line animation */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="w-full h-[1px] bg-primary animate-scan" />
      </div>

      <div className="container relative z-20 text-center px-4">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium animate-reveal">
          Empowering Next-Gen UI/UX Designers
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight animate-reveal" style={{ animationDelay: '0.2s' }}>
          Raj Multimedia <br />
          <span className="bg-gradient-to-r from-primary via-primary-glow to-primary bg-clip-text text-transparent text-glow">
            Education
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10 animate-reveal" style={{ animationDelay: '0.4s' }}>
          Master the art of UI/UX design with our industry-leading curriculum.
          From wireframing to advanced prototyping, we turn beginners into professionals.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal" style={{ animationDelay: '0.6s' }}>
          <Button size="lg" className="rounded-full px-8 h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-glow transition-bounce">
            Join Now
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-12 border-white/20 bg-white/5 hover:bg-white/10 text-white font-semibold backdrop-blur-sm transition-smooth group">
            <Play className="mr-2 h-4 w-4 fill-white group-hover:scale-110 transition-transform" />
            Watch Trailer
          </Button>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};
