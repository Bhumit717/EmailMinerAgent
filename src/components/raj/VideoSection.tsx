import React from 'react';
import { Play, Star, Users, Award } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

export const VideoSection = () => {
  return (
    <section className="py-24 bg-slate-950 text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.15),transparent_40%)]" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_bottom_left,hsl(var(--primary)/0.15),transparent_40%)]" />

      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                See How We <span className="text-primary text-glow">Transform</span> Creative Minds
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                Our immersive training program focuses on practical skills and real-world projects. Watch our showcase reel to see the quality of work our students produce.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Users className="w-5 h-5" />
                  <span className="font-bold text-2xl">500+</span>
                </div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Students Trained</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Star className="w-5 h-5" />
                  <span className="font-bold text-2xl">4.9/5</span>
                </div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Average Rating</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary">
                  <Award className="w-5 h-5" />
                  <span className="font-bold text-2xl">100%</span>
                </div>
                <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">Job Support</p>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-2xl">
            <Dialog>
              <DialogTrigger asChild>
                <button className="relative w-full aspect-video rounded-2xl overflow-hidden group cursor-pointer shadow-2xl">
                  {/* Thumbnail Image Placeholder with Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800" />
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop')] bg-cover bg-center opacity-60 transition-transform duration-700 group-hover:scale-110" />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/40 transition-colors duration-300" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center transition-bounce group-hover:scale-110 group-hover:bg-primary shadow-glow">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                  </div>

                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-shimmer-overlay" />
                </button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden bg-black border-slate-800">
                <div className="aspect-video w-full">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                    title="Raj Multimedia Education Showcase"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
};
