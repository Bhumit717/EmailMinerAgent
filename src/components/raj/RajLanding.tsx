import React, { useState, useEffect, useRef } from 'react';
import Hero from './Hero';
import Curriculum from './Curriculum';
import VideoSection from './VideoSection';
import { Button } from "@/components/ui/button";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";

const RajLanding = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse follow effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const { clientX, clientY } = e;
        const x = (clientX / window.innerWidth) * 100;
        const y = (clientY / window.innerHeight) * 100;
        containerRef.current.style.setProperty('--mouse-x', `${x}%`);
        containerRef.current.style.setProperty('--mouse-y', `${y}%`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-slate-950 text-white selection:bg-primary/30 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), hsla(200, 100%, 50%, 0.1) 0%, transparent 40%),
          #020617
        `
      } as React.CSSProperties}
    >
      {/* Cinematic Background Layer */}
      <div className="fixed inset-0 bg-radial-grid opacity-20 pointer-events-none" />
      <div className="fixed inset-0 bg-scan-line animate-scan opacity-20 pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-8 flex justify-between items-center bg-gradient-to-b from-slate-950/80 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center font-bold text-xl shadow-glow">
            R
          </div>
          <span className="text-xl font-bold tracking-tighter hidden sm:block">RAJ MULTIMEDIA</span>
        </div>
        <div className="flex items-center gap-8">
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a href="#curriculum" className="hover:text-primary transition-smooth">Curriculum</a>
            <a href="#about" className="hover:text-primary transition-smooth">About</a>
            <a href="#careers" className="hover:text-primary transition-smooth">Careers</a>
          </div>
          <Button className="rounded-full px-6 shadow-glow transition-bounce hover:scale-105">
            Apply Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero onPlayVideo={() => setIsVideoOpen(true)} />

      {/* Curriculum Section */}
      <div id="curriculum">
        <Curriculum />
      </div>

      {/* Social Proof / Stats */}
      <section className="py-20 border-y border-slate-900 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: "Active Students", value: "2,500+" },
            { label: "Graduates", value: "10,000+" },
            { label: "Industry Partners", value: "150+" },
            { label: "Avg. Salary Hike", value: "85%" }
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-white text-glow">{stat.value}</div>
              <div className="text-sm text-slate-400 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-4 border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white shadow-glow">
                R
              </div>
              <span className="text-lg font-bold">RAJ MULTIMEDIA EDUCATION</span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs">
              Empowering next-gen designers to build the digital experiences of tomorrow.
            </p>
          </div>

          <div className="flex gap-4">
            {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
              <a key={i} href="#" className="p-3 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-primary hover:border-primary/50 transition-smooth">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-900 text-center text-slate-600 text-xs">
          © {new Date().getFullYear()} Raj Multimedia Education. All rights reserved. Cinematic Experience Designed by Bolt.
        </div>
      </footer>

      {/* Video Modal */}
      <VideoSection isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </div>
  );
};

export default RajLanding;
