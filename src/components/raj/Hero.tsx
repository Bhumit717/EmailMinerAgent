import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0A0A0B]">
      {/* Background Cinematic Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,_rgba(0,102,255,0.1)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0A0B]/50 to-[#0A0A0B]" />

        {/* Animated Scan Line */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-primary/20 shadow-[0_0_15px_rgba(0,102,255,0.5)] animate-scan z-10" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="animate-reveal [animation-delay:200ms] opacity-0">
            <Badge variant="outline" className="px-4 py-1 border-primary/30 bg-primary/5 text-primary-glow backdrop-blur-md">
              <Sparkles className="w-3 h-3 mr-2 animate-pulse" />
              Next Level UI/UX Designing
            </Badge>
          </div>

          <h1 className="text-4xl md:text-7xl font-bold tracking-tighter text-white animate-reveal [animation-delay:400ms] opacity-0">
            Master the Art of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow text-glow">
              Digital Experience
            </span>
          </h1>

          <p className="max-w-[700px] text-lg md:text-xl text-muted-foreground animate-reveal [animation-delay:600ms] opacity-0">
            Join Raj Multimedia Education and transform your creative vision into industry-leading UI/UX designs. Experience professional training that redefines excellence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-reveal [animation-delay:800ms] opacity-0">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 h-14 rounded-full shadow-glow transition-bounce">
              Start Your Journey
            </Button>
            <Button size="lg" variant="outline" className="border-primary/20 hover:bg-primary/5 text-white px-8 h-14 rounded-full backdrop-blur-md transition-smooth">
              <Play className="w-4 h-4 mr-2 fill-current" />
              Watch Showcase
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute top-20 right-10 w-48 h-48 bg-primary/5 rounded-full blur-[100px] animate-float [animation-delay:2s]" />
    </section>
  );
};

export default Hero;
