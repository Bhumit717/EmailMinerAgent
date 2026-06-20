import React, { useEffect, useState } from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';
import { Toaster } from '@/components/ui/sonner';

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
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Dynamic Mouse Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-300 opacity-50"
        style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, hsl(var(--primary) / 0.05), transparent 80%)`
        }}
      />

      <main className="relative z-10">
        <Hero />
        <VideoSection />
        <Curriculum />

        {/* Footer */}
        <footer className="py-12 border-t border-primary/10">
          <div className="container px-4 text-center">
            <p className="text-muted-foreground text-sm">
              © 2024 Raj Multimedia Education. All rights reserved. <br />
              <span className="text-primary/50">Next Level UI/UX Designing Agency & Academy</span>
            </p>
          </div>
        </footer>
      </main>

      <Toaster />
    </div>
  );
};

export default RajLanding;
