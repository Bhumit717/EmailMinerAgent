import React, { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="container relative z-10 text-center space-y-8">
        <Badge variant="secondary" className="animate-reveal opacity-0 px-4 py-1 text-sm font-medium tracking-wide border-primary/20 bg-primary/5 text-primary-glow">
          Next Generation Design Education
        </Badge>

        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold tracking-tighter animate-reveal opacity-0 [animation-delay:200ms]"
        >
          Mastering <br />
          <span className="bg-gradient-hero bg-clip-text text-transparent drop-shadow-sm">
            UI/UX Design
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-muted-foreground animate-reveal opacity-0 [animation-delay:400ms]">
          Join Raj Multimedia Education and transform your creative vision into professional digital experiences with our industry-leading UI/UX design curriculum.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal opacity-0 [animation-delay:600ms]">
          <Button size="lg" className="rounded-full px-8 text-base shadow-glow transition-bounce hover:scale-105">
            Get Started <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 text-base border-primary/20 hover:bg-primary/5 transition-smooth">
            Watch Reel <Play className="ml-2 h-4 w-4 fill-current" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
