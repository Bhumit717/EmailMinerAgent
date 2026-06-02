import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";

export const RajHero = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* Background Video/Animation Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/60 to-[#050505] z-10" />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-40"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-loop-with-blue-lights-40205-large.mp4"
            type="video/mp4"
          />
        </video>
      </div>

      <div className="container relative z-20 px-4 text-center animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          Next Level UI/UX Design Course
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          Raj Multimedia <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]">Education</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Master the art of creating intuitive digital experiences. Our industry-leading UI/UX course takes you from beginner to professional designer.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full shadow-glow animate-pulse-glow transition-all duration-300">
            Enroll Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full backdrop-blur-md">
            <Play className="mr-2 h-5 w-5 fill-current" /> Watch Demo Video
          </Button>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">100%</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Job Assistance</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">50+</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Live Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">Figma</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Expert Training</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">3 Months</div>
            <div className="text-xs uppercase tracking-widest text-gray-500">Fast Track</div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse" />
    </div>
  );
};
