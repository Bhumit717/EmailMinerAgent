import { Button } from "@/components/ui/button";
import { MoveRight, Play } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-glow/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80')] opacity-[0.03] grayscale" />
      </div>

      <div className="container relative z-10 text-center px-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6 animate-reveal">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold tracking-wider uppercase text-primary">Next Gen UI/UX Academy</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-reveal [animation-delay:200ms] opacity-0 fill-mode-forwards">
          Master the Art of <br />
          <span className="bg-clip-text text-transparent bg-gradient-primary text-glow">
            Digital Experiences
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-reveal [animation-delay:400ms] opacity-0 fill-mode-forwards">
          Join Raj Multimedia Education. Transform your creative vision into professional
          UI/UX design excellence with industry-leading mentors.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal [animation-delay:600ms] opacity-0 fill-mode-forwards">
          <Button size="lg" className="rounded-full h-14 px-8 text-lg group transition-bounce">
            Enroll Now
            <MoveRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg group bg-background/50 backdrop-blur-sm transition-smooth">
            <Play className="mr-2 w-5 h-5 fill-current" />
            Watch Showreel
          </Button>
        </div>
      </div>

      {/* Decorative Scanner Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent animate-scan" />
    </section>
  );
};
