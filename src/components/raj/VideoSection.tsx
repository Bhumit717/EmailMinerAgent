import React from 'react';
import { Play } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import { AspectRatio } from "@/components/ui/aspect-ratio";

export const VideoSection = () => {
  const videoId = "rCXfm9VHoMc"; // Student Showcase Reel 2024

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="max-w-5xl mx-auto">
          <Dialog>
            <DialogTrigger asChild>
              <div className="group relative cursor-pointer rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-float">
                {/* Video Preview Overlay */}
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors z-10" />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-primary/90 flex items-center justify-center shadow-glow group-hover:scale-110 transition-bounce">
                    <Play className="w-8 h-8 md:w-12 md:h-12 fill-white text-white ml-1" />
                  </div>
                </div>

                {/* Cinematic Border Shimmer */}
                <div className="absolute inset-0 shimmer-overlay opacity-0 group-hover:opacity-100 transition-opacity z-15" />

                {/* Thumbnail Image (Simulated with Gradient for Next-Level look if no img) */}
                <div className="aspect-video bg-gradient-to-br from-slate-900 via-primary/20 to-slate-900 flex items-center justify-center">
                   <div className="text-center px-4">
                     <h3 className="text-2xl md:text-4xl font-bold mb-2">Student Showcase Reel</h3>
                     <p className="text-slate-400">See what our graduates are creating</p>
                   </div>
                </div>
              </div>
            </DialogTrigger>

            <DialogContent className="max-w-5xl p-0 overflow-hidden bg-black border-none ring-0">
              <AspectRatio ratio={16 / 9}>
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title="Raj Multimedia Education Student Showcase"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </AspectRatio>
            </DialogContent>
          </Dialog>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Hours of Content", value: "200+" },
              { label: "Hands-on Projects", value: "15+" },
              { label: "Student Satisfaction", value: "98%" },
              { label: "Placement Rate", value: "92%" }
            ].map((stat, i) => (
              <div key={i} className="animate-reveal" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
