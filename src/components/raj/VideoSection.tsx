import React from 'react';
import { Button } from "@/components/ui/button";
import { Play, ShieldCheck, GraduationCap, Award } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export const VideoSection = () => {
  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="bg-card border border-border/50 rounded-3xl overflow-hidden shadow-2xl relative group">
          {/* Background Shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:animate-shimmer-overlay pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-8 md:p-12 flex flex-col justify-center order-2 lg:order-1">
              <div className="flex gap-4 mb-8">
                <div className="flex flex-col items-center gap-1">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-bold uppercase text-muted-foreground">Certified</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <GraduationCap className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-bold uppercase text-muted-foreground">Expert Led</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <Award className="w-6 h-6 text-primary" />
                  <span className="text-[10px] font-bold uppercase text-muted-foreground">Premium</span>
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-6">Experience Our Next-Level Showcase</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Watch our latest 2024 Student Showcase Reel to see the professional
                quality of projects our students build during the UI/UX design course.
                Experience the "Raj Multimedia" difference.
              </p>

              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="gap-3 h-14 px-8 text-lg font-bold group shadow-glow transition-bounce">
                    <Play className="w-5 h-5 fill-current transition-transform group-hover:scale-125" />
                    Watch Ad Video
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-none aspect-video">
                  <DialogHeader className="sr-only">
                    <DialogTitle>Raj Multimedia Education - Ad Video</DialogTitle>
                  </DialogHeader>
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                    title="Raj Multimedia Education Ad Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="relative aspect-square lg:aspect-auto order-1 lg:order-2 bg-muted flex items-center justify-center overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
                alt="UI UX Team"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 transition-bounce cursor-pointer">
                   <div className="w-16 h-16 rounded-full bg-primary/80 flex items-center justify-center shadow-glow">
                      <Play className="w-8 h-8 text-white fill-current" />
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
