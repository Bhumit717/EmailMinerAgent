import { Hero } from "./Hero";
import { Curriculum } from "./Curriculum";
import { VideoSection } from "./VideoSection";

const RajLanding = () => {
  return (
    <main className="min-h-screen bg-slate-50">
      <Hero />
      <Curriculum />
      <VideoSection />
      <footer className="py-12 bg-slate-900 text-slate-400 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <p>© 2024 Raj Multimedia Education. Empowering the next generation of designers.</p>
        </div>
      </footer>
    </main>
  );
};

export default RajLanding;
