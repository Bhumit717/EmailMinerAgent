import React, { useState, useEffect, useRef } from 'react';
import {
  Palette,
  MousePointer2,
  Layout,
  Smartphone,
  Monitor,
  Play,
  Layers,
  Zap,
  ArrowRight,
  Figma,
  Target,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const RajMultimediaLanding = () => {
  const [isCinematic, setIsCinematic] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial entrance animation trigger
    const timer = setTimeout(() => {
      heroRef.current?.classList.add('opacity-100');
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isCinematic) {
      interval = setInterval(() => {
        window.scrollBy({ top: 1, behavior: 'auto' });
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 30);
    }
    return () => clearInterval(interval);
  }, [isCinematic]);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress((currentScroll / totalScroll) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-black text-white overflow-hidden selection:bg-primary selection:text-white">
      {/* Cinematic Scanning Line */}
      <div className="fixed inset-0 pointer-events-none z-50">
        <div className="w-full h-px bg-primary/20 shadow-[0_0_15px_rgba(59,130,246,0.5)] animate-scan opacity-30" />
      </div>

      {/* Background Ambient Glows */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/20 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* Cinematic Progress Bar */}
      {isCinematic && (
        <div className="fixed top-0 left-0 w-full h-1 z-[100] bg-white/10">
          <div
            className="h-full bg-primary shadow-[0_0_10px_#3b82f6] transition-all duration-300 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      )}

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-6 md:px-12 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-glow">
            <Palette className="text-white w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tighter">RAJ MULTIMEDIA</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#course" className="hover:text-primary transition-colors">Course</a>
          <a href="#curriculum" className="hover:text-primary transition-colors">Curriculum</a>
          <a href="#tools" className="hover:text-primary transition-colors">Tools</a>
          <a href="#career" className="hover:text-primary transition-colors">Career</a>
        </div>
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={() => setIsCinematic(!isCinematic)}
            className={`hidden md:flex items-center gap-2 ${isCinematic ? 'text-primary bg-primary/10' : 'text-gray-400'}`}
          >
            <Play className={`w-4 h-4 ${isCinematic ? 'fill-primary' : ''}`} />
            {isCinematic ? 'Cinematic Mode On' : 'Cinematic Mode'}
          </Button>
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-white transition-all duration-500">
            Enquire Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-20 pb-32 px-6 md:px-12 opacity-0 transition-opacity duration-1000">
        <div className="max-w-6xl mx-auto text-center">
          <Badge className="mb-6 py-1 px-4 bg-primary/10 text-primary border-primary/20 animate-slide-up">
            Master UI/UX Design for the Future
          </Badge>

          <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-none animate-slide-up [animation-delay:200ms]">
            CRAFTING <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-purple-500">DIGITAL</span>
            <br />
            EXPERIENCES
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 animate-slide-up [animation-delay:400ms]">
            Transform your creative vision into industry-standard digital products. Join Raj Multimedia's elite UI/UX program and master the art of user-centric design.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-slide-up [animation-delay:600ms]">
            <Button size="lg" className="h-16 px-10 text-lg bg-primary hover:bg-primary/90 shadow-glow hover:scale-105 transition-all group">
              Start Your Journey
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="ghost" className="h-16 px-10 text-lg text-white hover:bg-white/5 border border-white/10 group">
              <Play className="mr-2 fill-primary text-primary" />
              Watch Promo
            </Button>
          </div>
        </div>

        {/* Floating Design Elements */}
        <div className="absolute top-1/2 left-10 md:left-20 w-32 h-32 bg-primary/5 rounded-3xl border border-primary/10 backdrop-blur-sm hidden lg:flex items-center justify-center animate-float [animation-delay:1s]">
          <Figma className="w-12 h-12 text-primary/40" />
        </div>
        <div className="absolute bottom-20 right-10 md:right-20 w-40 h-40 bg-purple-500/5 rounded-full border border-purple-500/10 backdrop-blur-sm hidden lg:flex items-center justify-center animate-float [animation-delay:2s]">
          <Smartphone className="w-16 h-16 text-purple-500/30" />
        </div>
      </section>

      {/* Course Modules Section */}
      <section id="curriculum" className="py-32 px-6 bg-white/[0.02] relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Master the <span className="text-primary">Curriculum</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">From fundamentals to advanced prototyping, our course covers everything you need to become a professional UI/UX designer.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Target, title: 'UX Research', desc: 'Master user personas, empathy mapping, and user journey creation.' },
              { icon: Layout, title: 'Wireframing', desc: 'Learn to build low-fidelity structures that form the backbone of great design.' },
              { icon: MousePointer2, title: 'Interaction Design', desc: 'Create seamless transitions and micro-interactions that delight users.' },
              { icon: Palette, title: 'Visual Design', desc: 'Understand color psychology, typography, and design systems.' },
              { icon: Smartphone, title: 'Mobile First', desc: 'Design responsive interfaces for iOS, Android, and Web platforms.' },
              { icon: Layers, title: 'Prototyping', desc: 'Build high-fidelity interactive prototypes with industry tools.' }
            ].map((item, index) => (
              <div key={index} className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <item.icon className="w-12 h-12 text-primary mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools Showcase */}
      <section id="tools" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Industry Standard <span className="text-primary">Toolkit</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Get hands-on experience with the tools used by world-class design teams at Apple, Google, and Meta.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['Figma', 'Adobe XD', 'Sketch', 'Photoshop', 'Illustrator', 'After Effects'].map((tool) => (
                <div key={tool} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="font-medium">{tool}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 w-full aspect-square bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-[4rem] border border-white/10 flex items-center justify-center animate-pulse-glow">
              <div className="grid grid-cols-2 gap-8">
                <Figma className="w-20 h-20 text-white animate-float" />
                <Zap className="w-20 h-20 text-yellow-400 animate-float [animation-delay:0.5s]" />
                <Monitor className="w-20 h-20 text-blue-400 animate-float [animation-delay:1s]" />
                <Layers className="w-20 h-20 text-purple-400 animate-float [animation-delay:1.5s]" />
              </div>
            </div>
            {/* Background Decorative Circles */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-primary/20 rounded-full animate-ping [animation-duration:4s]" />
          </div>
        </div>
      </section>

      {/* Career CTA */}
      <section id="career" className="py-32 px-6 bg-primary/5 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <Users className="w-16 h-16 text-primary mx-auto mb-8 animate-bounce" />
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">READY TO <span className="text-primary italic">TRANSFORM</span>?</h2>
          <p className="text-xl text-gray-400 mb-12">
            Join 500+ successful graduates working in top tech companies worldwide.
            Limited seats available for the next batch.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <Button size="lg" className="h-16 px-12 text-xl bg-primary hover:scale-105 transition-transform">
              Apply Now
            </Button>
            <div className="text-left">
              <p className="text-sm text-gray-500">Next Batch Starts</p>
              <p className="font-bold">Monday, 15th Oct</p>
            </div>
          </div>
        </div>
        {/* Shimmer effect background */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent -translate-x-full animate-shimmer" />
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>© 2024 RAJ MULTIMEDIA EDUCATION. Elevating Design Standards.</p>
      </footer>
    </div>
  );
};

export default RajMultimediaLanding;
