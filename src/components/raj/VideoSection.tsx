import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Play } from 'lucide-react';

export const VideoSection = () => {
  return (
    <section className="py-24 bg-slate-950 px-4">
      <div className="max-w-5xl mx-auto">
        <Dialog>
          <DialogTrigger asChild>
            <div className="relative group cursor-pointer overflow-hidden rounded-3xl border border-white/10 shadow-2xl transition-smooth aspect-video">
              {/* Video Thumbnail Placeholder / Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-950 flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
              </div>

              {/* Play Button Overlay */}
              <div className="relative z-10 flex flex-col items-center space-y-6">
                <div className="w-20 h-20 flex items-center justify-center rounded-full bg-primary text-white shadow-glow group-hover:scale-110 transition-bounce">
                  <Play className="h-8 w-8 fill-current ml-1" />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-white">Watch Student Showcase</h3>
                  <p className="text-slate-400">See what our designers are building</p>
                </div>
              </div>

              {/* Decorative scan line */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-x-0 top-0 h-[2px] bg-primary/30 animate-scan" />
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-4xl p-0 border-none bg-transparent shadow-none">
            <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-glow">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                title="Raj Multimedia Education Showcase"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
