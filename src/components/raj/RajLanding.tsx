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
    <div className="min-h-screen bg-[#030712] text-white selection:bg-primary/30 selection:text-primary relative overflow-hidden">
      {/* Cinematic Background Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px]" />

        {/* Mouse follow glow */}
        <div
          className="absolute w-[800px] h-[800px] rounded-full opacity-20 transition-transform duration-300 ease-out"
          style={{
            background: `radial-gradient(circle, hsl(var(--primary) / 0.4) 0%, transparent 70%)`,
            left: mousePos.x - 400,
            top: mousePos.y - 400,
          }}
        />

        {/* Scan lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-10 bg-[length:100%_4px,3px_100%] pointer-events-none opacity-20" />

        {/* Scanning beam */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-primary/20 shadow-[0_0_15px_hsl(var(--primary))] animate-scan z-20" />
      </div>

      {/* Content */}
      <main className="relative z-10">
        <Hero />
        <VideoSection />
        <Curriculum />

        {/* Footer */}
        <footer className="py-20 px-6 border-t border-white/5">
          <div className="container mx-auto text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Raj Multimedia Education. All rights reserved. <br />
              <span className="text-primary/50 text-xs mt-2 block">Designed for UI/UX Excellence</span>
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default RajLanding;
