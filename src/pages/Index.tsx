import { Hero } from "@/components/raj/Hero";
import { Overview } from "@/components/raj/Overview";
import { Curriculum } from "@/components/raj/Curriculum";
import { VideoSection } from "@/components/raj/VideoSection";
import { Contact } from "@/components/raj/Contact";
import { Footer } from "@/components/raj/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background selection:bg-primary/30 selection:text-primary transition-smooth">
      <Hero />
      <Overview />
      <VideoSection />
      <Curriculum />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
