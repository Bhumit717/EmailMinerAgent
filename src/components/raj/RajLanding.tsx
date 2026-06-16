import React, { useEffect, useState } from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';

const RajLanding = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Cinematic Background Effects */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        {/* Animated Scan Line */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-24 w-full animate-scan" />

        {/* Dynamic Glow that follows mouse */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] transition-all duration-300 ease-out opacity-50"
          style={{
            left: mousePos.x - 300,
            top: mousePos.y - 300
          }}
        />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--primary)/0.05) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-glow">
              <span className="text-white font-black text-xl">R</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Raj <span className="text-primary">Multimedia</span></span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">Courses</a>
            <a href="#" className="hover:text-primary transition-colors">Showcase</a>
            <a href="#" className="hover:text-primary transition-colors">About Us</a>
            <button className="bg-primary text-white px-5 py-2 rounded-lg font-bold shadow-soft hover:shadow-glow transition-bounce">
              Join Now
            </button>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <VideoSection />
        <Curriculum />
      </main>

      <footer className="py-12 border-t border-border/40 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-primary font-bold">R</span>
            </div>
            <span className="font-bold">Raj Multimedia Education</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2024 Raj Multimedia Education. Next-Level UI/UX Design Training.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
