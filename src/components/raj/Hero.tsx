import React, { useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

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
      {/* Animated Scan Line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[2px] bg-primary/20 animate-scan opacity-30 shadow-[0_0_15px_hsl(var(--primary))]" />
      </div>

      {/* Mouse Follow Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40 transition-opacity duration-500"
        style={{
          background: 'radial-gradient(circle 400px at var(--mouse-x) var(--mouse-y), hsl(var(--primary) / 0.15), transparent 80%)'
        }}
      />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 text-center max-w-4xl mx-auto space-y-8 animate-reveal">
        <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm mb-4">
          <span className="text-primary-glow text-sm font-medium tracking-wider uppercase">Next Level Design Education</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight bg-gradient-hero bg-clip-text text-transparent pb-2">
          Raj Multimedia <br /> Education
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Master the art of UI/UX Design with our cinematic curriculum.
          Bridge the gap between imagination and digital reality.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="lg" className="rounded-full px-8 h-14 text-lg font-semibold bg-primary hover:bg-primary/90 transition-bounce shadow-glow">
            Start Learning
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg font-semibold border-white/20 hover:bg-white/10 backdrop-blur-sm transition-smooth group">
            <Play className="mr-2 h-5 w-5 fill-current group-hover:scale-110 transition-transform" />
            Watch Trailer
          </Button>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 animate-float opacity-20 hidden lg:block">
        <div className="w-20 h-20 rounded-2xl border border-primary/50 rotate-12 backdrop-blur-sm" />
      </div>
      <div className="absolute top-20 right-10 animate-float opacity-20 hidden lg:block" style={{ animationDelay: '1s' }}>
        <div className="w-16 h-16 rounded-full border border-primary-glow/50 -rotate-12 backdrop-blur-sm" />
      </div>
    </section>
  );
};
