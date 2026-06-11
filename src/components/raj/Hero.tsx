import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 animate-reveal">
          <Sparkles className="w-4 h-4" />
          <span>Next Level UI/UX Designing</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-reveal [animation-delay:200ms]">
          Master the Art of <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-glow to-primary text-glow">
            Digital Experiences
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-reveal [animation-delay:400ms]">
          Launch your career in UI/UX Design with Raj Multimedia Education.
          Learn industry-standard tools and build a professional portfolio that stands out.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal [animation-delay:600ms]">
          <Button size="lg" className="h-12 px-8 text-base font-semibold shadow-glow transition-bounce hover:scale-105">
            Join Now
          </Button>
          <Button size="lg" variant="outline" className="h-12 px-8 text-base font-semibold transition-smooth hover:bg-primary/5">
            View Curriculum
          </Button>
        </div>
      </div>
    </section>
  );
};
