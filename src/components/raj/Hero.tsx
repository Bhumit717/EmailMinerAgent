import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary-glow/20 rounded-full blur-[120px] animate-pulse-glow" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-6 animate-reveal">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Next Level UI/UX Designing
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
          Master the Art of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-glow to-primary animate-reveal">
            Digital Experiences
          </span>
        </h1>

        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          Join Raj Multimedia Education's premier UI/UX design course.
          Transform your creative vision into professional digital products.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Button size="lg" className="h-12 px-8 rounded-full shadow-glow hover:shadow-primary/40 transition-smooth">
            Start Learning Now
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8 rounded-full border-primary/20 hover:bg-primary/5 transition-smooth group">
            <Play className="mr-2 h-4 w-4 fill-primary group-hover:scale-110 transition-smooth" />
            Watch Showreel
          </Button>
        </div>

        <div className="mt-20 relative max-w-5xl mx-auto animate-float">
          <div className="aspect-video rounded-2xl border border-primary/20 bg-card/50 backdrop-blur-xl shadow-2xl overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=2070&auto=format&fit=crop"
              alt="UI UX Design Dashboard"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-smooth"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            <div className="absolute bottom-6 left-6 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-primary/50 flex items-center justify-center bg-background/50 backdrop-blur-md">
                <Play className="h-5 w-5 fill-primary text-primary" />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium">Preview Course Content</p>
                <p className="text-xs text-muted-foreground">3:45 min • Cinematic Intro</p>
              </div>
            </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 border border-primary/10 rounded-full animate-scan pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 border border-primary/10 rounded-full animate-scan pointer-events-none" style={{ animationDirection: 'reverse' }} />
        </div>
      </div>
    </section>
  );
};
