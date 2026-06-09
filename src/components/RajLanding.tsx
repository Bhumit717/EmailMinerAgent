import { useState } from 'react';
import { Hero } from './raj/Hero';
import { Overview } from './raj/Overview';
import { Curriculum } from './raj/Curriculum';
import { VideoSection } from './raj/VideoSection';
import { Contact } from './raj/Contact';
import { Footer } from './raj/Footer';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const RajLanding = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const handleWatchVideo = () => {
    setIsVideoOpen(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <Hero onWatchVideo={handleWatchVideo} />
      <Overview />
      <Curriculum />
      <VideoSection onWatchVideo={handleWatchVideo} />
      <Contact />
      <Footer />

      {/* Video Modal */}
      <Dialog open={isVideoOpen} onOpenChange={setIsVideoOpen}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-none">
          <DialogHeader className="p-4 bg-background">
            <DialogTitle>Raj Multimedia Education - UI/UX Design Course</DialogTitle>
          </DialogHeader>
          <div className="aspect-video w-full">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Raj Multimedia Education UI/UX Design Course"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
