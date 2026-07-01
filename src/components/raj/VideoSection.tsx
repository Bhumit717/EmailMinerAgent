import React from 'react';
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface VideoSectionProps {
  isOpen: boolean;
  onClose: () => void;
  videoId?: string;
}

const VideoSection: React.FC<VideoSectionProps> = ({
  isOpen,
  onClose,
  videoId = "rCXfm9VHoMc"
}) => {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl p-0 bg-transparent border-none overflow-hidden shadow-2xl">
        <div className="relative aspect-video w-full bg-black rounded-xl overflow-hidden ring-1 ring-white/10">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title="Student Showcase Reel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-none"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VideoSection;
