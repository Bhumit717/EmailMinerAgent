import React, { useRef, useEffect } from 'react';
import Hero from './Hero';
import Curriculum from './Curriculum';
import VideoSection from './VideoSection';
import { Button } from "@/components/ui/button";
import { Github, Twitter, Instagram, Linkedin } from "lucide-react";

const RajLanding = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = ((clientX - left) / width) * 100;
      const y = ((clientY - top) / height) * 100;

      containerRef.current.style.setProperty('--mouse-x', `${x}%`);
      containerRef.current.style.setProperty('--mouse-y', `${y}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-slate-950 text-white selection:bg-primary selection:text-white relative overflow-hidden"
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '50%'
      } as React.CSSProperties}
    >
      {/* Cinematic Background Effects */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 z-0"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), hsl(var(--primary) / 0.15), transparent 80%)`
        }}
      />

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--primary)/0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--primary)/0.05)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      <header className="fixed top-0 w-full z-50 border-b border-white/5 bg-slate-950/50 backdrop-blur-md">
        <div className="container px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-slate-950">R</div>
            <span className="font-bold text-xl tracking-tight uppercase">Raj Multimedia</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">Courses</a>
            <a href="#" className="hover:text-primary transition-colors">Curriculum</a>
            <a href="#" className="hover:text-primary transition-colors">Showcase</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </nav>

          <Button size="sm" className="bg-primary hover:bg-primary/90 text-slate-950 font-bold">
            Apply Now
          </Button>
        </div>
      </header>

      <main className="relative z-10 pt-16">
        <Hero />
        <Curriculum />
        <VideoSection />
      </main>

      <footer className="py-20 border-t border-white/5 bg-slate-950 relative z-10">
        <div className="container px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center font-bold text-slate-950">R</div>
                <span className="font-bold text-xl tracking-tight uppercase">Raj Multimedia Education</span>
              </div>
              <p className="text-slate-400 max-w-sm mb-6">
                Empowering the next generation of digital artists and UI/UX designers through industry-leading education and hands-on experience.
              </p>
              <div className="flex items-center gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-bounce"><Twitter className="h-5 w-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-bounce"><Instagram className="h-5 w-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-bounce"><Linkedin className="h-5 w-5" /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-bounce"><Github className="h-5 w-5" /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-6">Programs</h4>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#" className="hover:text-primary transition-colors">UI/UX Design</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Graphic Design</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Motion Graphics</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Web Development</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Contact</h4>
              <ul className="space-y-4 text-slate-400">
                <li>Email: hello@rajmultimedia.edu</li>
                <li>Phone: +1 (555) 000-0000</li>
                <li>Location: Digital Arts District, NY</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 text-sm">
            <p>© 2024 Raj Multimedia Education. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
