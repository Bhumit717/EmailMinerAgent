import React from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';

export const RajLanding = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Curriculum />
      <VideoSection />

      {/* Simple Footer */}
      <footer className="py-12 bg-slate-950 text-white/40 border-t border-white/5 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:row items-center justify-between gap-6">
          <div className="text-xl font-bold text-white">Raj Multimedia</div>
          <div className="text-sm">© 2024 Raj Multimedia Education. All rights reserved.</div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-smooth">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
