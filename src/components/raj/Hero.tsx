import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="container relative z-10 mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-reveal [animation-delay:200ms] opacity-0">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-xs font-medium tracking-wider uppercase text-primary">Next-Gen UI/UX Education</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-reveal [animation-delay:400ms] opacity-0">
          Raj Multimedia <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow text-glow">
            Education Center
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10 animate-reveal [animation-delay:600ms] opacity-0 leading-relaxed">
          Master the art of UI/UX design with industry experts. We bridge the gap between creative vision and technical excellence.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 animate-reveal [animation-delay:800ms] opacity-0">
          <Button size="lg" className="h-12 px-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow group">
            Start Learning
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8 rounded-full border-primary/20 bg-primary/5 hover:bg-primary/10 backdrop-blur-sm">
            View Curriculum
          </Button>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};
