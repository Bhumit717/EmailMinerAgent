import React from 'react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play } from 'lucide-react';

export const VideoSection = () => {
  const videoId = "rCXfm9VHoMc"; // Student Showcase Reel 2024 for Raj Multimedia Education

  return (
    <section className="py-24 bg-slate-950 relative overflow-hidden">
      <div className="container px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            See the <span className="text-primary">Impact</span>
          </h2>

          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-3xl overflow-hidden cursor-pointer group shadow-2xl">
                <img
                  src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors flex items-center justify-center">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-glow animate-pulse-glow group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white fill-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-left translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <p className="text-white font-bold text-lg mb-1">Raj Multimedia Education Showcase</p>
                  <p className="text-slate-300 text-sm">Experience the journey of our UI/UX designers</p>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-5xl p-0 bg-black border-slate-800">
              <div className="aspect-video">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title="Raj Multimedia Education Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Background radial grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10"
           style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
    </section>
  );
};
