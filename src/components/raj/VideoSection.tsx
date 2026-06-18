import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Play } from 'lucide-react';

export const VideoSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative max-w-5xl mx-auto group">
          {/* Decorative Border Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />

          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-3xl overflow-hidden cursor-pointer bg-black shadow-2xl">
                {/* Thumbnail Image (Simulated with Gradient and Logo) */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-black to-accent/20 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center animate-pulse-glow hover:scale-110 transition-transform duration-500">
                    <Play className="w-10 h-10 text-white fill-white ml-1" />
                  </div>
                  <h3 className="mt-8 text-3xl font-bold text-white tracking-tight text-glow">Watch Showcase Reel</h3>
                </div>

                {/* Scanning Animation */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                  <div className="w-full h-[2px] bg-primary/30 animate-scan shadow-[0_0_15px_hsl(var(--primary))]" />
                </div>

                {/* Overlay Text */}
                <div className="absolute bottom-10 left-10 text-left">
                  <p className="text-white/60 text-sm font-medium uppercase tracking-[0.2em] mb-2">Raj Multimedia Education</p>
                  <p className="text-white text-xl font-bold">2024 Student Showcase</p>
                </div>
              </div>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[90vw] md:max-w-[80vw] lg:max-w-[1000px] p-0 border-none bg-transparent">
              <div className="aspect-video w-full rounded-2xl overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                  title="Raj Multimedia Education Showcase"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};
