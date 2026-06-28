import React from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';

export const RajLanding = () => {
  return (
    <div className="min-h-screen bg-slate-950 font-sans selection:bg-primary/30 selection:text-primary">
      <Hero />
      <VideoSection />
      <Curriculum />

      {/* Simple Footer */}
      <footer className="py-12 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>© 2024 Raj Multimedia Education. Shaping the future of UI/UX design.</p>
      </footer>
    </div>
  );
};
