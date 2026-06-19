import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play } from "lucide-react";

export const VideoSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="relative group cursor-pointer">
          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-primary/20 shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1600"
                  alt="Student Showcase"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center text-white shadow-glow animate-float group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Student Showcase 2024</h3>
                  <p className="text-white/70">See the masterpieces created by our talented designers.</p>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-5xl p-0 overflow-hidden border-none bg-transparent shadow-none">
              <div className="aspect-video w-full">
                <iframe
                  className="w-full h-full rounded-xl shadow-2xl"
                  src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                  title="Raj Multimedia Education Showcase"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};
