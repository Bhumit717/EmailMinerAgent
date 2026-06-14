import React from 'react';
import { Button } from "@/components/ui/button";
import { Sparkles, Palette, MousePointer2, Layers } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container relative z-10 mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-primary/10 border border-primary/20 text-primary animate-reveal">
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium tracking-wide uppercase">Next Level Design Education</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-reveal" style={{ animationDelay: '0.1s' }}>
          Master <span className="text-primary text-glow">UI/UX Design</span> <br />
          with Raj Multimedia
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-reveal" style={{ animationDelay: '0.2s' }}>
          Go beyond basic tools. Learn the psychology of design, advanced prototyping, and industry-standard workflows to build world-class digital experiences.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 animate-reveal" style={{ animationDelay: '0.3s' }}>
          <Button size="lg" className="h-14 px-8 text-lg rounded-full shadow-glow hover:scale-105 transition-bounce">
            Start Your Journey
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full hover:bg-primary/5 transition-smooth">
            View Curriculum
          </Button>
        </div>

        {/* Feature Icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-reveal" style={{ animationDelay: '0.4s' }}>
          {[
            { icon: Palette, label: "Visual Design" },
            { icon: MousePointer2, label: "Interaction" },
            { icon: Layers, label: "User Research" },
            { icon: Sparkles, label: "Portfolio Ready" }
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:border-primary/30 transition-smooth group">
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-bounce">
                <feature.icon className="w-6 h-6" />
              </div>
              <span className="font-medium text-sm md:text-base">{feature.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Scan Line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[1px] bg-primary/20 absolute animate-scan top-0" />
      </div>
    </section>
  );
};

export default Hero;
