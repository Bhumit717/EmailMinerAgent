import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export const VideoSection = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-primary-glow/5 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 animate-bounce">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Experience the Future</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Visualize Your <span className="text-primary text-glow">Creative Growth</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Watch our signature introduction to UI/UX design and see how we transform beginners into experts.
            </p>
          </div>

          <div className="relative group rounded-3xl overflow-hidden border border-primary/20 shadow-glow bg-black/40 backdrop-blur-sm aspect-video flex items-center justify-center">
            {/* Thumbnail Placeholder Overlay */}
            <img
              src="https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2000&auto=format&fit=crop"
              alt="UI UX Workshop"
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-700"
            />

            <Dialog>
              <DialogTrigger asChild>
                <div className="relative z-10 cursor-pointer">
                  <div className="w-24 h-24 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/50 group-hover:scale-110 transition-smooth group-hover:shadow-glow">
                    <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-lg animate-pulse-glow">
                      <Play className="h-8 w-8 fill-white text-white ml-1" />
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <span className="text-white font-bold text-lg tracking-wide drop-shadow-md">PLAY AD VIDEO</span>
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-5xl p-0 overflow-hidden bg-black border-primary/20 rounded-2xl">
                <div className="aspect-video w-full">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </DialogContent>
            </Dialog>

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-card/50 border border-primary/10 hover:border-primary/30 transition-smooth">
              <h4 className="text-3xl font-bold text-primary mb-1">500+</h4>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Trained Designers</p>
            </div>
            <div className="p-6 rounded-2xl bg-card/50 border border-primary/10 hover:border-primary/30 transition-smooth">
              <h4 className="text-3xl font-bold text-primary mb-1">95%</h4>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Placement Rate</p>
            </div>
            <div className="p-6 rounded-2xl bg-card/50 border border-primary/10 hover:border-primary/30 transition-smooth">
              <h4 className="text-3xl font-bold text-primary mb-1">15+</h4>
              <p className="text-sm text-muted-foreground uppercase tracking-wider font-semibold">Expert Instructors</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
