import { useEffect, useState } from "react";
import { Hero } from "./Hero";
import { Curriculum } from "./Curriculum";
import { VideoSection } from "./VideoSection";

export const RajLanding = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 relative overflow-hidden">
      {/* Global Mouse Follow Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 opacity-50"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, hsl(var(--primary) / 0.08), transparent 80%)`,
        }}
      />

      <main className="relative z-10">
        <Hero />
        <VideoSection />
        <Curriculum />
      </main>

      <footer className="py-12 px-6 border-t border-primary/10">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-bold text-glow">
            Raj Multimedia <span className="text-primary">Education</span>
          </div>
          <div className="text-muted-foreground text-sm">
            © 2024 Raj Multimedia Education. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-smooth">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
