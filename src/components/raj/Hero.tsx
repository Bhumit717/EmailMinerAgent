import React from 'react';
import { Button } from "@/components/ui/button";
import { Play, Sparkles } from "lucide-react";

interface HeroProps {
  onPlayVideo: () => void;
}

const Hero: React.FC<HeroProps> = ({ onPlayVideo }) => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-8 animate-reveal">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-md mb-4">
          <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-sm font-medium text-slate-300">Next Level Design Education</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-tight">
          Master UI/UX <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary-glow to-blue-400">
            Crafting the Future
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Unlock your creative potential with Raj Multimedia Education. Expert-led training
          designed for the modern designer.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <Button
            size="lg"
            className="h-14 px-8 text-lg rounded-full shadow-glow transition-bounce hover:scale-105"
            onClick={onPlayVideo}
          >
            Watch Ad Video
            <Play className="ml-2 w-5 h-5 fill-current" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-14 px-8 text-lg rounded-full border-slate-700 hover:bg-slate-800 text-white transition-smooth"
          >
            Explore Curriculum
          </Button>
        </div>
      </div>

      {/* Hero Preview Card */}
      <div className="relative mt-20 w-full max-w-5xl mx-auto group cursor-pointer" onClick={onPlayVideo}>
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition-smooth" />
        <div className="relative aspect-video rounded-xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=2000"
            alt="Design Interface"
            className="w-full h-full object-cover opacity-60 transition-smooth group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center animate-pulse-glow">
              <Play className="w-8 h-8 text-white fill-current translate-x-0.5" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
