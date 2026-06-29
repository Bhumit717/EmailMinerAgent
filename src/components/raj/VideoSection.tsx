import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { Play } from 'lucide-react';
import { AspectRatio } from '@/components/ui/aspect-ratio';

const VideoSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const videoId = "rCXfm9VHoMc";

  return (
    <section className="py-24 bg-slate-950 text-white overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="relative group cursor-pointer max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl transition-smooth hover:scale-[1.01]">
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
              <div className="relative">
                <AspectRatio ratio={16 / 9}>
                  <img
                    src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                    alt="Student Showcase Reel 2024"
                    className="object-cover w-full h-full brightness-75 group-hover:brightness-90 transition-smooth"
                  />
                </AspectRatio>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-glow animate-pulse-glow group-hover:scale-110 transition-bounce">
                    <Play className="w-8 h-8 fill-white ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-2xl font-bold mb-2">Student Showcase Reel 2024</h3>
                  <p className="text-white/70">See the incredible work from our latest UI/UX Design graduates.</p>
                </div>
              </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[800px] p-0 bg-transparent border-none">
              <AspectRatio ratio={16 / 9}>
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg shadow-2xl"
                ></iframe>
              </AspectRatio>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
