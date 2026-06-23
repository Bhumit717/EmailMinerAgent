import React from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';

const RajLanding = () => {
  return (
    <main className="min-h-screen bg-background selection:bg-primary/30">
      <Hero />
      <VideoSection />
      <Curriculum />

      {/* Footer-like section */}
      <section className="py-20 px-4 border-t border-border bg-muted/20">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6">Ready to redefine your design career?</h3>
          <p className="text-muted-foreground mb-10 text-lg">
            Join the ranks of elite designers who have mastered the art of cinematic UI/UX.
          </p>
          <button className="px-10 py-5 rounded-2xl bg-primary text-primary-foreground font-bold text-xl shadow-glow hover:scale-105 transition-bounce">
            Enroll in Raj Multimedia Education
          </button>
        </div>
      </section>
    </main>
  );
};

export default RajLanding;
