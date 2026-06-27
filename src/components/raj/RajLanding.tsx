import React from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';
import { Button } from "@/components/ui/button";
import { Github, Twitter, Instagram, Linkedin } from 'lucide-react';

export const RajLanding = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-primary selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">R</span>
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">Raj Multimedia</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-primary transition-colors">Courses</a>
            <a href="#" className="hover:text-primary transition-colors">Portfolio</a>
            <a href="#" className="hover:text-primary transition-colors">Testimonials</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>

          <Button variant="outline" className="rounded-full border-primary/50 text-primary hover:bg-primary hover:text-white transition-bounce">
            Enroll Now
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <Hero />
        <Curriculum />
        <VideoSection />

        {/* Call to Action */}
        <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900 text-center relative overflow-hidden">
          <div className="container px-4 relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to start your <span className="text-primary">career</span>?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Join 5,000+ students who have successfully launched their careers in UI/UX design with Raj Multimedia Education.
            </p>
            <Button size="lg" className="rounded-full px-12 h-14 bg-primary hover:bg-primary/90 text-lg font-bold shadow-glow transition-bounce">
              Start Learning Today
            </Button>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">R</span>
                </div>
                <span className="font-bold text-xl tracking-tight">Raj Multimedia</span>
              </div>
              <p className="text-slate-500 text-sm max-w-xs">
                Premium UI/UX design education for the next generation of digital creators.
              </p>
            </div>

            <div className="flex gap-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-smooth">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-smooth">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-smooth">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-primary hover:text-white transition-smooth">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
            <p>© 2024 Raj Multimedia Education. All rights reserved.</p>
            <div className="flex gap-8">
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
