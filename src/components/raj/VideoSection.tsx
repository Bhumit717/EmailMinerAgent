import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play } from "lucide-react";

const VideoSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Experience Our Impact</h2>
          <p className="text-lg text-muted-foreground">
            Witness how we transform aspiring designers into industry-leading creatives. Our student showcase reel captures the essence of Raj Multimedia Education.
          </p>
        </div>

        <div className="relative group cursor-pointer animate-reveal [animation-delay:400ms] opacity-0">
          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-primary/20">
                {/* Video Placeholder/Thumbnail */}
                <img
                  src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070"
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors duration-500" />

                {/* Cinematic Border Glow */}
                <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-primary flex items-center justify-center shadow-glow transition-bounce group-hover:scale-110">
                    <Play className="w-8 h-8 md:w-12 md:h-12 text-primary-foreground fill-current ml-1" />
                  </div>
                </div>

                {/* Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white text-xl md:text-2xl font-bold">Student Showcase Reel 2024</p>
                  <p className="text-white/60">Raj Multimedia Education • Professional Curriculum</p>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-5xl p-0 bg-black border-none overflow-hidden aspect-video">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                title="Raj Multimedia Education Showreel"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
