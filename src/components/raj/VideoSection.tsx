import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, ExternalLink } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const VideoSection = () => {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container px-4">
        <div className="bg-slate-900 rounded-[2rem] p-8 md:p-16 relative overflow-hidden group shadow-2xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--primary)_1px,transparent_1px)] bg-[length:24px_24px] pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-center gap-12 relative z-10">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Watch Our <br />
                <span className="text-primary text-glow">Student Showcase</span>
              </h2>
              <p className="text-slate-400 text-lg mb-8 max-w-lg mx-auto lg:mx-0">
                Witness the incredible talent and professional projects created by our students during the 2024 UI/UX immersive program.
              </p>

              <div className="flex items-center justify-center lg:justify-start gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Student" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-medium text-slate-300">Join 500+ successful designers</span>
              </div>
            </div>

            <div className="flex-1 w-full max-w-2xl">
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative cursor-pointer group/video transition-bounce hover:scale-[1.02]">
                    <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-2xl border border-white/10 shadow-glow">
                      <img
                        src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2000&auto=format&fit=crop"
                        alt="Video Preview"
                        className="w-full h-full object-cover transition-smooth group-hover/video:scale-110 opacity-60"
                      />
                      <div className="absolute inset-0 bg-primary/20 group-hover/video:bg-primary/10 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-2xl group-hover/video:scale-110 transition-bounce">
                          <Play className="h-8 w-8 text-slate-950 fill-slate-950 ml-1" />
                        </div>
                      </div>
                    </AspectRatio>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 bg-black border-white/10">
                  <AspectRatio ratio={16 / 9}>
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                      title="Raj Multimedia Education Showcase"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="rounded-lg"
                    />
                  </AspectRatio>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
