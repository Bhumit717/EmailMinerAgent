import Hero from "./Hero";
import VideoSection from "./VideoSection";
import Curriculum from "./Curriculum";

const RajLanding = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0B] selection:bg-primary selection:text-white">
      <Hero />
      <VideoSection />
      <Curriculum />

      {/* Cinematic Footer Section */}
      <footer className="py-20 border-t border-white/5 bg-[#080809]">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Raj Multimedia Education</h2>
          <p className="text-muted-foreground mb-8">Redefining UI/UX Excellence for the next generation.</p>
          <div className="flex justify-center space-x-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Courses</a>
            <a href="#" className="hover:text-primary transition-colors">Student Gallery</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <p className="mt-12 text-xs text-muted-foreground/50">© 2024 Raj Multimedia Education. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
