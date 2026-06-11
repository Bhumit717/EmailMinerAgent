import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, X } from "lucide-react";

export const VideoSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="relative max-w-4xl mx-auto rounded-3xl overflow-hidden aspect-video shadow-2xl group">
          {/* Video Thumbnail Overlay */}
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] transition-smooth group-hover:bg-black/30">
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button
                  size="icon"
                  className="w-20 h-20 rounded-full bg-primary text-primary-foreground shadow-glow transition-bounce hover:scale-110"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[90vw] md:max-w-4xl p-0 bg-transparent border-none overflow-hidden aspect-video">
                <div className="relative w-full h-full">
                  <iframe
                    className="w-full h-full rounded-xl"
                    src={`https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1`}
                    title="Raj Multimedia Education - Ad Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute -top-12 right-0 text-white hover:bg-white/10"
                    onClick={() => setIsOpen(false)}
                  >
                    <X className="w-6 h-6" />
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Watch our Student Showcase</h3>
              <p className="text-white/80">See what our students are creating</p>
            </div>
          </div>

          {/* Placeholder for actual thumbnail */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-muted animate-pulse" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80')] bg-cover bg-center" />
        </div>
      </div>
    </section>
  );
};
