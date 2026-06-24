import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Play } from "lucide-react";

export const VideoSection = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="relative max-w-5xl mx-auto">
          {/* Decorative Elements */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" />

          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-3xl overflow-hidden cursor-pointer shadow-2xl group border-4 border-slate-100">
                <img
                  src="https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=2070&auto=format&fit=crop"
                  alt="Video Preview"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center group-hover:bg-slate-900/30 transition-colors">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-glow animate-float">
                    <Play className="w-8 h-8 text-primary fill-primary ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold text-white mb-2">Student Showcase Reel 2024</h3>
                  <p className="text-slate-200">See how our students are changing the world through design.</p>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="max-w-5xl p-0 bg-transparent border-none">
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/rCXfm9VHoMc?autoplay=1"
                  title="Raj Multimedia Education Ad Video"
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
