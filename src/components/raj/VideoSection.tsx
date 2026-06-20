import React from 'react';
import { Play } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

export const VideoSection = () => {
  return (
    <section className="py-24 relative bg-primary/5">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-8">See the Magic in Action</h2>

          <Dialog>
            <DialogTrigger asChild>
              <div className="relative aspect-video rounded-2xl overflow-hidden cursor-pointer group shadow-glow">
                {/* Thumbnail / Placeholder */}
                <div className="absolute inset-0 bg-slate-900 flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070"
                    alt="UI/UX Showcase"
                    className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/10 transition-colors" />
                </div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center shadow-glow animate-pulse group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                </div>

                {/* Text Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-left bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-white font-medium text-lg">Student Showcase Reel 2024</p>
                  <p className="text-white/60 text-sm">Experience the quality of our hands-on training</p>
                </div>
              </div>
            </DialogTrigger>

            <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-none">
              <div className="aspect-video">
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

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Success Rate', value: '98%' },
              { label: 'Happy Students', value: '5000+' },
              { label: 'Partners', value: '120+' },
              { label: 'Design Awards', value: '15' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl md:text-4xl font-bold text-primary mb-1">{stat.value}</p>
                <p className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
