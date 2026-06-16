import React from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <div className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Cinematic Reveal Effect */}
      <div className="animate-reveal opacity-0" style={{ animationDelay: '0.2s' }}>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>Next Level Learning Experience</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Master <span className="text-primary text-glow">UI/UX Design</span> <br />
          with Raj Multimedia Education
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
          Unlock your creative potential with our industry-leading curriculum.
          From conceptual wireframing to high-fidelity prototyping, we guide you
          through every step of the design journey.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="h-14 px-8 text-lg font-semibold shadow-glow animate-pulse-glow hover:scale-105 transition-bounce">
            Start Your Journey
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold hover:bg-primary/5 transition-smooth">
            View Curriculum
          </Button>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>
    </div>
  );
};
