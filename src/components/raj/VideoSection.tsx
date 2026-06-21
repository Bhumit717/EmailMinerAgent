import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, Film } from "lucide-react";

export const VideoSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-8 text-primary">
            <Film className="w-6 h-6" />
            <span className="font-semibold tracking-wider uppercase">Student Showcase Reel 2024</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold mb-12">See What's Possible</h2>

          <Dialog>
            <DialogTrigger asChild>
              <div className="relative group cursor-pointer aspect-video rounded-3xl overflow-hidden shadow-2xl border border-primary/20">
                <img
                  src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
                  alt="Video Preview"
                  className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-smooth" />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-primary flex items-center justify-center text-white shadow-glow group-hover:scale-110 transition-bounce">
                    <Play className="w-10 h-10 fill-current" />
                  </div>
                </div>

                <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-3xl transition-smooth" />
              </div>
            </DialogTrigger>

            <DialogContent className="max-w-5xl p-0 bg-black border-none overflow-hidden aspect-video">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                title="Raj Multimedia Education Showcase"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </DialogContent>
          </Dialog>

          <p className="mt-12 text-muted-foreground text-lg">
            Experience the next level of design education. Join our community of creative professionals.
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    </section>
  );
};
