import React, { useEffect, useState } from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';
import { Button } from '@/components/ui/button';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

export const RajLanding = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-background selection:bg-primary/30">
      {/* Dynamic Background Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, hsl(var(--primary) / 0.05), transparent 80%)`
        }}
      />

      {/* Global Background Pattern */}
      <div className="fixed inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="font-bold text-xl tracking-tight">Raj Multimedia</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Courses</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">About</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Showcase</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Contact</a>
          </nav>

          <Button variant="default" size="sm" className="rounded-full px-6 shadow-glow">
            Apply Now
          </Button>
        </div>
      </header>

      <main>
        <Hero />
        <VideoSection />
        <Curriculum />

        {/* Call to Action Section */}
        <section className="py-24 text-center">
          <div className="container mx-auto px-4">
            <div className="bg-primary/5 border border-primary/20 rounded-[3rem] py-20 px-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-125" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -ml-32 -mb-32 transition-transform duration-700 group-hover:scale-125" />

              <h2 className="text-4xl md:text-6xl font-bold mb-8 relative z-10">
                Ready to transform your <br />
                <span className="text-primary text-glow">design career?</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 relative z-10">
                Join our upcoming cohort and start your journey towards becoming a world-class designer.
              </p>
              <Button size="lg" className="h-16 px-10 text-xl font-bold rounded-full shadow-glow hover:scale-105 transition-bounce relative z-10">
                Start Your Journey
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <p className="font-bold text-lg mb-2">Raj Multimedia Education</p>
              <p className="text-muted-foreground text-sm">Empowering the next generation of designers.</p>
            </div>

            <div className="flex gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
            </div>

            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Raj Multimedia. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
