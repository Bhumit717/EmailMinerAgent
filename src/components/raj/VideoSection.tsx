import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, X } from "lucide-react";

export const VideoSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const videoId = "rCXfm9VHoMc"; // Student Showcase Reel 2024

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 transform origin-top-left" />

      <div className="container relative z-10 mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold mb-8 text-glow">Watch Our Students Excel</h2>

        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <div className="relative max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer">
              <img
                src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                alt="Student Showcase"
                className="w-full h-full object-cover transition-smooth group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-smooth group-hover:bg-black/30">
                <Button
                  size="icon"
                  className="w-20 h-20 rounded-full bg-primary hover:bg-primary-glow shadow-glow transition-bounce"
                  asChild
                >
                  <div>
                    <Play className="w-8 h-8 fill-current" />
                  </div>
                </Button>
              </div>

              <div className="absolute bottom-6 left-6 text-left">
                <p className="text-white font-semibold text-lg drop-shadow-md">Course Showcase</p>
                <p className="text-white/80 text-sm drop-shadow-md">See why we're the best in multimedia education</p>
              </div>
            </div>
          </DialogTrigger>
          <DialogContent className="max-w-5xl p-0 bg-black border-none overflow-hidden aspect-video">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
