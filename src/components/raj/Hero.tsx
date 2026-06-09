import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Palette, Layers, ArrowRight, Sparkles, Play } from "lucide-react";

interface HeroProps {
  onWatchVideo: () => void;
}

export const Hero = ({ onWatchVideo }: HeroProps) => {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
      </div>

      <div className="container relative z-10 px-4 mx-auto">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/30 text-primary animate-reveal">
            <Sparkles className="w-3 h-3 mr-2" />
            Next Level UI/UX Design Course
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-reveal" style={{ animationDelay: '0.1s' }}>
            Master the Art of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">
              Digital Experiences
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-10 max-w-2xl animate-reveal" style={{ animationDelay: '0.2s' }}>
            Raj Multimedia Education offers a dynamic program exploring the intersection of design, technology, and user experience. Start your journey today.
          </p>

          <div className="flex flex-wrap justify-center gap-4 animate-reveal" style={{ animationDelay: '0.3s' }}>
            <Button size="lg" className="h-14 px-8 text-lg font-semibold rounded-full group shadow-glow transition-smooth hover:scale-105">
              Enroll Now
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-14 px-8 text-lg font-semibold rounded-full border-2 transition-smooth hover:bg-muted"
              onClick={onWatchVideo}
            >
              <Play className="mr-2 w-5 h-5 fill-current" />
              Watch Ad Video
            </Button>
          </div>

          <div className="mt-16 relative w-full max-w-5xl animate-reveal" style={{ animationDelay: '0.4s' }}>
            <div className="aspect-[16/9] rounded-2xl border-4 border-muted/50 bg-card overflow-hidden shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
              <img
                src="https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=2070&auto=format&fit=crop"
                alt="UI UX Design Setup"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-smooth shadow-glow group"
                  onClick={onWatchVideo}
                >
                  <Play className="w-8 h-8 text-white fill-current ml-1" />
                </div>
              </div>

              <div className="absolute top-8 left-8 p-4 bg-background/80 backdrop-blur-md rounded-xl border border-white/20 shadow-lg animate-float">
                <Palette className="w-8 h-8 text-primary mb-2" />
                <div className="h-2 w-12 bg-primary/20 rounded-full" />
              </div>
              <div className="absolute bottom-12 right-12 p-4 bg-background/80 backdrop-blur-md rounded-xl border border-white/20 shadow-lg animate-float" style={{ animationDelay: '1.5s' }}>
                <Layers className="w-8 h-8 text-accent mb-2" />
                <div className="h-2 w-16 bg-accent/20 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
