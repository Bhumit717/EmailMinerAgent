import { Hero } from "./Hero";
import { Overview } from "./Overview";
import { Curriculum } from "./Curriculum";
import { VideoSection } from "./VideoSection";
import { Contact } from "./Contact";
import { Footer } from "./Footer";

const RajLanding = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">R</div>
            <span className="text-xl font-bold tracking-tight">Raj Multimedia</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="hover:text-primary transition-colors">Curriculum</a>
            <a href="#" className="hover:text-primary transition-colors">Showcase</a>
            <a href="#" className="hover:text-primary transition-colors">Admissions</a>
            <button className="px-5 py-2 rounded-full bg-primary text-primary-foreground font-bold hover:shadow-glow transition-smooth">
              Join Now
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <Overview />
        <VideoSection />
        <Curriculum />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default RajLanding;
