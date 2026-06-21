import React, { useState, useEffect } from 'react';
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
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Scan Line */}
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        <div className="w-full h-[2px] bg-primary/20 shadow-[0_0_15px_hsl(var(--primary))] animate-scan" />
      </div>

      {/* Mouse Follow Glow Effect */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300 opacity-50"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, hsl(var(--primary) / 0.08), transparent 80%)`
        }}
      />

      {/* Radial Grid Pattern Background */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
        style={{ backgroundImage: 'radial-gradient(hsl(var(--primary)) 1px, transparent 0)', backgroundSize: '40px 40px' }}
      />

      <main className="relative z-10">
        <Hero />
        <VideoSection />
        <Curriculum />

        <footer className="py-12 border-t border-primary/10">
          <div className="container px-4 mx-auto text-center text-muted-foreground">
            <p>© 2024 Raj Multimedia Education. All rights reserved.</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default RajLanding;
