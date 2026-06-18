import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 animate-reveal" style={{ animationDelay: '0.1s' }}>
          <Sparkles className="w-4 h-4" />
          <span className="text-sm font-medium tracking-wide uppercase">Next-Gen UI/UX Design Course</span>
        </div>

        <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-6 animate-reveal" style={{ animationDelay: '0.2s' }}>
          Design Your <span className="text-primary text-glow">Future</span> <br />
          at Raj Multimedia
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-reveal" style={{ animationDelay: '0.3s' }}>
          Master the art of creating breathtaking user experiences. Join the elite league of UI/UX designers with our industry-leading curriculum.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 animate-reveal" style={{ animationDelay: '0.4s' }}>
          <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full shadow-glow transition-bounce hover:scale-105">
            Enroll Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold rounded-full border-2 hover:bg-primary/5 transition-bounce">
            View Curriculum
          </Button>
        </div>
      </div>

      {/* Visual Element: Floating Design Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="relative h-full w-full max-w-7xl mx-auto">
           <div className="absolute top-1/4 -left-10 w-32 h-32 bg-card border rounded-2xl rotate-12 animate-float shadow-lg opacity-20" />
           <div className="absolute top-1/3 -right-10 w-48 h-48 bg-card border rounded-3xl -rotate-6 animate-float shadow-xl opacity-20" style={{ animationDelay: '1s' }} />
           <div className="absolute bottom-1/4 left-1/4 w-40 h-40 bg-card border rounded-full animate-float shadow-2xl opacity-20" style={{ animationDelay: '2s' }} />
        </div>
      </div>
    </section>
  );
};
