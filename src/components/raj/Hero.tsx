import React from 'react';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 px-6">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-glow/10 rounded-full blur-[120px] animate-pulse delay-1000" />
      </div>

      <div className="container relative z-10 mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 animate-reveal [animation-fill-mode:backwards]">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium tracking-wide uppercase">Next Level UI/UX Education</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-reveal [animation-delay:200ms] [animation-fill-mode:backwards]">
          Master the Art of <br />
          <span className="bg-gradient-hero bg-clip-text text-transparent text-glow">
            Digital Experiences
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-reveal [animation-delay:400ms] [animation-fill-mode:backwards]">
          Join Raj Multimedia Education and transform your creative vision into industry-leading designs.
          The future of UI/UX design starts here.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal [animation-delay:600ms] [animation-fill-mode:backwards]">
          <Button size="lg" className="h-14 px-8 text-lg font-semibold group transition-bounce shadow-glow">
            Start Learning Now
            <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold backdrop-blur-sm border-white/10 hover:bg-white/5">
            View Curriculum
          </Button>
        </div>
      </div>

      {/* Floating Elements for Cinematic Feel */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 rounded-full bg-gradient-to-b from-primary/50 to-transparent" />
      </div>
    </section>
  );
};
