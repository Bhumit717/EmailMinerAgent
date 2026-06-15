import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play } from "lucide-react";

const VideoSection = () => {
  return (
    <section className="py-20 bg-[#0A0A0B]">
      <div className="container px-4 md:px-6">
        <div className="relative group cursor-pointer overflow-hidden rounded-3xl border border-white/5 shadow-2xl">
          <div className="aspect-video relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1586717791821-3f44a563dc4c?auto=format&fit=crop&q=80"
              alt="UI/UX Showcase"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />

            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <button className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-glow transform transition-bounce group-hover:scale-110">
                    <Play className="w-8 h-8 text-white fill-current ml-1" />
                  </button>
                </DialogTrigger>
                <DialogContent className="max-w-5xl p-0 bg-transparent border-none">
                  <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,102,255,0.3)]">
                    <iframe
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                      title="Raj Multimedia Education Showcase"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Content Overlay */}
            <div className="absolute bottom-10 left-10 text-white">
              <p className="text-primary font-semibold mb-2">Student Showcase 2024</p>
              <h2 className="text-3xl font-bold">See our impact in action</h2>
            </div>
          </div>

          {/* Shimmer Overlay */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer-overlay" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
