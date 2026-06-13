import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play, Star, ShieldCheck, Trophy } from "lucide-react";

export const VideoSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-24 relative overflow-hidden bg-primary/5">
      <div className="container px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 animate-reveal">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-warning/10 text-warning-foreground text-xs font-bold uppercase tracking-wider mb-6 border border-warning/20">
              <Star className="w-3 h-3 fill-current" />
              Student Showcase
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
              See the Quality of Our <span className="text-primary">Learning Experience</span>
            </h2>
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary mt-1">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">Industry standard workflows</h3>
                  <p className="text-muted-foreground">Learn the exact process used in top-tier design agencies.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary mt-1">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">Portfolio-ready projects</h3>
                  <p className="text-muted-foreground">Every assignment is designed to be a standout piece in your portfolio.</p>
                </div>
              </div>
            </div>

            <Dialog open={isOpen} onOpenChange={setIsOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="rounded-full px-8 h-14 bg-primary hover:bg-primary/90 shadow-glow transition-bounce group">
                  Watch Showcase
                  <Play className="ml-2 w-5 h-5 fill-current" />
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[800px] p-0 overflow-hidden bg-black aspect-video border-none">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1&rel=0`}
                  title="Raj Multimedia Education Showcase"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </DialogContent>
            </Dialog>
          </div>

          <div className="lg:w-1/2 relative group animate-reveal [animation-delay:200ms]">
            <div className="relative z-10 rounded-3xl overflow-hidden border-4 border-background shadow-card transition-smooth group-hover:scale-[1.02]">
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                alt="UI/UX Design Course"
                className="w-full aspect-[4/3] object-cover brightness-75 group-hover:brightness-90 transition-all duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  onClick={() => setIsOpen(true)}
                  variant="ghost"
                  size="icon"
                  className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md text-white border-2 border-white/50 hover:bg-primary hover:border-primary transition-bounce"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </Button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                 <p className="text-white/70 text-sm font-medium mb-1">Watch Now</p>
                 <h4 className="text-white text-xl font-bold">2024 Course Curriculum Overview</h4>
              </div>
            </div>

            {/* Background elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/30 rounded-full blur-2xl -z-10 animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/20 rounded-full blur-3xl -z-10" />

            <div className="absolute -right-8 top-1/4 p-4 bg-background border rounded-2xl shadow-glow animate-float">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                      <Star className="w-5 h-5 text-success fill-success" />
                   </div>
                   <div>
                      <p className="text-xs text-muted-foreground font-bold">RATING</p>
                      <p className="text-sm font-bold">4.9 / 5.0</p>
                   </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
