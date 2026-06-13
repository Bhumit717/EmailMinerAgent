import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Cinematic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-10 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <div className="container relative z-10 text-center px-4">
        <div className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase border rounded-full bg-primary/5 border-primary/20 text-primary animate-reveal">
          Premier UI/UX Design Institute
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-reveal [animation-delay:200ms]">
          Design Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-glow text-glow">Future</span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 animate-reveal [animation-delay:400ms]">
          Master the art of creating breathtaking digital experiences. Raj Multimedia Education provides industry-standard UI/UX designing courses that transform beginners into professionals.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-reveal [animation-delay:600ms]">
          <Button size="lg" className="rounded-full px-8 h-14 text-lg font-semibold shadow-glow hover:scale-105 transition-bounce group">
            Start Learning
            <Play className="ml-2 w-5 h-5 fill-current group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg font-semibold hover:bg-primary/5 transition-smooth">
            Explore Courses
          </Button>
        </div>
      </div>

      {/* Decorative Scan Line */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[2px] bg-primary/10 animate-scan shadow-[0_0_15px_rgba(var(--primary),0.3)]" />
      </div>
    </section>
  );
};
