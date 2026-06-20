import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

        {/* Animated Scan Line */}
        <div className="absolute top-0 left-0 w-full h-[10vh] bg-scan-line animate-scan pointer-events-none opacity-20" />

        {/* Glow Spheres */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-primary-glow/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container relative z-10 text-center px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 animate-reveal">
          <Sparkles className="w-4 h-4" />
          <span>Next-Gen UI/UX Education</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-reveal" style={{ animationDelay: '0.1s' }}>
          Master the Art of <br />
          <span className="text-transparent bg-clip-text bg-gradient-hero text-glow">
            Cinematic UI Design
          </span>
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-reveal" style={{ animationDelay: '0.2s' }}>
          Raj Multimedia Education brings you the most advanced UI/UX design curriculum.
          Learn to create websites that don't just work, but inspire.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-reveal" style={{ animationDelay: '0.3s' }}>
          <Button size="lg" className="h-14 px-8 text-lg font-semibold shadow-glow transition-bounce hover:scale-105">
            Get Started
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold bg-background/50 backdrop-blur-sm border-primary/20 hover:bg-primary/5 transition-smooth">
            View Curriculum
          </Button>
        </div>
      </div>
    </section>
  );
};
