import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";

interface VideoSectionProps {
  onWatchVideo: () => void;
}

export const VideoSection = ({ onWatchVideo }: VideoSectionProps) => {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
      <div className="container px-4 mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div
              className="aspect-video rounded-2xl bg-black/40 backdrop-blur flex items-center justify-center border border-white/20 shadow-2xl relative group cursor-pointer"
              onClick={onWatchVideo}
            >
              <div className="absolute inset-0 overflow-hidden rounded-2xl">
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <div className="absolute bottom-4 left-4 flex items-center gap-2">
                   <Badge className="bg-primary hover:bg-primary border-none">Promotional Video</Badge>
                   <span className="text-xs text-white/70">2:45 • Raj Multimedia Ed.</span>
                 </div>
              </div>
              <div className="w-20 h-20 bg-white text-primary rounded-full flex items-center justify-center shadow-glow group-hover:scale-110 transition-smooth">
                <Play className="w-8 h-8 fill-current ml-1" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-bold mb-6">Master Industry Tools</h2>
            <p className="text-white/80 text-lg mb-8">
              Gain hands-on experience with the tools that professional designers use every day. master Figma, Adobe XD, and Sketch to create seamless user experiences.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl border border-white/10">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg" alt="Figma" className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Figma</h4>
                  <p className="text-sm text-white/60">Collaborative Design & Prototyping</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-white/10 rounded-xl border border-white/10">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/c/c2/Adobe_XD_CC_icon.svg" alt="Adobe XD" className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Adobe XD</h4>
                  <p className="text-sm text-white/60">Experience Design & High-Fidelity Mockups</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
