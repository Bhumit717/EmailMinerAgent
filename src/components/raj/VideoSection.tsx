import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, Sparkles } from "lucide-react";

export const VideoSection = () => {
  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 animate-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-primary-glow text-sm">
              <Sparkles size={16} />
              <span>Cinematic Learning Experience</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Experience the Future of <span className="text-primary-glow">UI/UX Education</span>
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed">
              Don't just learn tools. Master the philosophy of design through our immersive video-led curriculum.
              Watch our student showcase reel to see the quality of work produced at Raj Multimedia Education.
            </p>

            <ul className="space-y-4">
              {['Project-based learning', 'Industry-expert mentors', 'Portfolio-ready outcomes'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex-1 w-full max-w-2xl">
            <Dialog>
              <DialogTrigger asChild>
                <div className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer shadow-2xl border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200"
                    alt="Video Preview"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center animate-pulse-glow transition-bounce group-hover:scale-110">
                      <Play className="fill-white ml-1" size={32} />
                    </div>
                  </div>
                  <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-2xl transition-all duration-500 pointer-events-none" />
                </div>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px] p-0 bg-transparent border-none">
                <div className="aspect-video w-full rounded-lg overflow-hidden bg-black shadow-glow">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                    title="Raj Multimedia Student Showcase"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
};
