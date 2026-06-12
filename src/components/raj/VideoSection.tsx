import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, Star } from "lucide-react";

export const VideoSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 bg-foreground text-background overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />

      <div className="container px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center gap-2 text-primary-glow mb-6">
              <Star className="w-5 h-5 fill-current" />
              <span className="font-bold tracking-widest uppercase text-sm">Student Showcase</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              See How We Build <br />
              <span className="text-primary-glow">Next-Level</span> Portfolio
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-lg">
              Watch our student showcase reel and discover the standard of work
              produced at Raj Multimedia Education.
            </p>
            <div className="flex items-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-glow">500+</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Students</div>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-glow">100%</div>
                <div className="text-sm text-muted-foreground uppercase tracking-wider">Job Placement</div>
              </div>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-[2rem] blur-2xl group-hover:bg-primary/30 transition-smooth" />
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <button className="relative aspect-video w-full rounded-[2rem] overflow-hidden bg-muted group/btn">
                  <img
                    src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80"
                    alt="Video Thumbnail"
                    className="w-full h-full object-cover transition-smooth group-hover/btn:scale-110 opacity-60"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-glow animate-pulse-glow group-hover/btn:scale-110 transition-bounce">
                      <Play className="w-8 h-8 text-white fill-current ml-1" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-8 left-8 text-left">
                    <p className="text-sm font-semibold text-primary-glow uppercase tracking-widest mb-2">Watch Now</p>
                    <p className="text-xl font-bold text-white">Student Showcase Reel 2024</p>
                  </div>
                </button>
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
                ></iframe>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>
    </section>
  );
};
