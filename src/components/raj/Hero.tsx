import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

        {/* Animated Scan Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-primary/20 shadow-[0_0_15px_hsl(var(--primary))] animate-scan z-10 opacity-30" />

        {/* Glow Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-reveal [animation-delay:200ms] opacity-0">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          <span className="text-xs font-medium text-primary tracking-wider uppercase">Next Level UI/UX Design</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-reveal [animation-delay:400ms] opacity-0">
          <span className="bg-clip-text text-transparent bg-gradient-hero text-glow">
            Raj Multimedia
          </span>
          <br />
          <span className="text-foreground">Education</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-reveal [animation-delay:600ms] opacity-0">
          Master the art of high-end UI/UX design. We don't just teach tools; we craft the future of digital experiences with cinematic precision.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal [animation-delay:800ms] opacity-0">
          <Button size="lg" className="h-14 px-8 text-lg font-semibold transition-bounce shadow-glow group">
            Start Learning
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold bg-background/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 transition-smooth">
            <Play className="mr-2 h-5 w-5 fill-primary text-primary" />
            Watch Showreel
          </Button>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/2 left-10 lg:left-20 animate-float opacity-20 hidden md:block">
        <div className="w-16 h-16 rounded-2xl border-2 border-primary/30 rotate-12" />
      </div>
      <div className="absolute bottom-1/4 right-10 lg:right-20 animate-float opacity-20 hidden md:block" style={{ animationDelay: '2s' }}>
        <div className="w-20 h-20 rounded-full border-2 border-primary/30" />
      </div>
    </section>
  );
};

export default Hero;
