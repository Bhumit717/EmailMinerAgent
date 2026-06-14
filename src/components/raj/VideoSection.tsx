import React from 'react';
import { Play, Shield, Users, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const VideoSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold tracking-tight">Experience Our <span className="text-primary">Next Level</span> Learning</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                See for yourself how we're transforming students into design leaders. Our "Ad Video" showcases the vibrant culture, professional tools, and the creative energy at Raj Multimedia.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Industry Standards</h4>
                  <p className="text-sm text-muted-foreground">Master tools that top tech firms use daily.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold">Community Led</h4>
                  <p className="text-sm text-muted-foreground">Join 10,000+ graduates globally.</p>
                </div>
              </div>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="h-14 px-8 rounded-full shadow-glow group">
                  <Play className="w-5 h-5 mr-2 fill-current group-hover:scale-110 transition-bounce" />
                  Watch Ad Video
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-primary/20">
                <DialogHeader className="p-4 bg-background border-b border-border">
                  <DialogTitle className="flex items-center gap-2">
                    <Play className="w-4 h-4 text-primary" />
                    Student Showcase Reel 2024
                  </DialogTitle>
                </DialogHeader>
                <div className="aspect-video w-full">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                    title="Raj Multimedia Ad Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex-1 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border group">
              <img
                src="https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=1000"
                alt="UI/UX Workspace"
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <Dialog>
                <DialogTrigger asChild>
                  <button className="absolute inset-0 flex items-center justify-center group/btn">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-glow animate-pulse-glow group-hover/btn:scale-110 transition-bounce">
                      <Play className="w-8 h-8 text-white fill-current ml-1" />
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-primary/20">
                  <DialogHeader className="p-4 bg-background border-b border-border">
                    <DialogTitle className="flex items-center gap-2">
                      <Play className="w-4 h-4 text-primary" />
                      Student Showcase Reel 2024
                    </DialogTitle>
                  </DialogHeader>
                  <div className="aspect-video w-full">
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                      title="Raj Multimedia Ad Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </DialogContent>
              </Dialog>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                  <div className="p-2 rounded-lg bg-yellow-400 text-black">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-sm italic tracking-wide">"BEST DESIGN ACADEMY 2024"</div>
                    <div className="text-white/60 text-[10px] uppercase tracking-widest font-medium">Educational Excellence Awards</div>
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

export default VideoSection;
