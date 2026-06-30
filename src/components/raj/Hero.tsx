import React from 'react';
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20">
      <div className="container px-4 relative z-10 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider text-primary uppercase bg-primary/10 rounded-full border border-primary/20 animate-reveal" style={{ animationDelay: '0.1s' }}>
          Next-Level UI/UX Design Academy
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-reveal" style={{ animationDelay: '0.2s' }}>
          Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow text-glow">Digital</span> <br />
          Masterpieces
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-reveal" style={{ animationDelay: '0.3s' }}>
          Join Raj Multimedia Education and master the art of UI/UX design.
          From wireframing to high-fidelity prototyping, we turn vision into reality.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal" style={{ animationDelay: '0.4s' }}>
          <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-glow transition-bounce">
            Enroll Now
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-primary/20 hover:bg-primary/5 transition-smooth">
            <Play className="mr-2 h-5 w-5 fill-primary text-primary" /> View Showcase
          </Button>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-float opacity-50" style={{ animationDelay: '0.5s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-primary-glow rounded-full animate-float opacity-30" style={{ animationDelay: '1.2s' }} />
    </section>
  );
};

export default Hero;
