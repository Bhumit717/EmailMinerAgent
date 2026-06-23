import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play } from "lucide-react";

export const VideoSection = () => {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="relative group cursor-pointer">
          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-3xl overflow-hidden border border-border shadow-2xl group transition-bounce hover:scale-[1.01]">
                {/* Video Placeholder/Thumbnail */}
                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070"
                  alt="UI/UX Design Studio"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-glow group-hover:scale-110 transition-bounce">
                    <Play className="text-primary-foreground ml-1" size={40} fill="currentColor" />
                  </div>
                  <h3 className="mt-8 text-3xl font-bold text-foreground text-glow">Watch Our Student Showcase</h3>
                  <p className="mt-2 text-muted-foreground text-lg">See the future of UI/UX in action</p>
                </div>

                {/* Animated Shimmer Effect */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-smooth">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-[transform] duration-1000 ease-in-out" />
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-5xl p-0 bg-black border-none overflow-hidden aspect-video">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                title="Raj Multimedia Education - Student Showcase"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </DialogContent>
          </Dialog>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold text-primary mb-2">5000+</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Graduates</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2">95%</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Placement Rate</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2">50+</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Design Partners</p>
          </div>
          <div>
            <p className="text-4xl font-bold text-primary mb-2">12</p>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Global Awards</p>
          </div>
        </div>
      </div>
    </section>
  );
};
