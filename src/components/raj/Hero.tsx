import React from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      <div className="container relative z-10 px-4 mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 animate-reveal">
            <Sparkles className="w-4 h-4" />
            <span>Next Level UI/UX Design Education</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-hero bg-clip-text text-transparent animate-reveal" style={{ animationDelay: '0.1s' }}>
            Raj Multimedia Education
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-10 leading-relaxed animate-reveal max-w-2xl mx-auto" style={{ animationDelay: '0.2s' }}>
            Master the art of creating breathtaking digital experiences with our industry-leading curriculum and cinematic approach to design.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-glow transition-bounce">
              Explore Curriculum
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-primary/20 hover:bg-primary/5 transition-bounce">
              Watch Ad Video
            </Button>
          </div>
        </div>
      </div>

      {/* Cinematic Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-6xl -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[128px] animate-pulse-glow" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-[128px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>
    </section>
  );
};
