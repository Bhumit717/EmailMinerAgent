import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  Layout,
  Users,
  MousePointer2,
  Smartphone,
  Monitor,
  Layers,
  Zap,
  ArrowRight,
  Sparkles,
  Play
} from 'lucide-react';

const RajLanding = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const modules = [
    { icon: <Palette className="w-6 h-6" />, title: "Visual Design", desc: "Color psychology, typography & branding" },
    { icon: <Layout className="w-6 h-6" />, title: "Wireframing", desc: "High-fidelity prototypes & low-fi sketches" },
    { icon: <Users className="w-6 h-6" />, title: "User Research", desc: "Personas, empathy mapping & testing" },
    { icon: <Smartphone className="w-6 h-6" />, title: "Mobile UI", desc: "iOS & Android design guidelines" },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white overflow-hidden font-sans selection:bg-primary selection:text-white">
      {/* Cinematic Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-glow group-hover:scale-110 transition-smooth">
            <Zap className="text-white fill-white" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">RAJ MULTIMEDIA</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Course</a>
          <a href="#" className="hover:text-white transition-colors">Syllabus</a>
          <a href="#" className="hover:text-white transition-colors">Portfolio</a>
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-white transition-smooth">Login</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/30 bg-primary/5 text-primary animate-reveal">
          <Sparkles className="w-3 h-3 mr-2" /> NEXT GEN UI/UX COURSE
        </Badge>

        <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter leading-none animate-slide-up">
          DESIGN THE <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-primary to-purple-500 animate-shimmer bg-[length:200%_auto]">FUTURE</span>
        </h1>

        <p className="max-w-2xl text-gray-400 text-lg md:text-xl mb-10 animate-slide-up delay-100">
          Master the art of creating intuitive digital experiences. From concept to prototype, learn the industry-standard tools and design thinking process.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-200">
          <Button size="lg" className="h-14 px-8 bg-primary hover:bg-primary/90 text-white text-lg font-semibold shadow-glow rounded-full group">
            Start Learning <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="h-14 px-8 border-white/10 bg-white/5 hover:bg-white/10 text-lg font-semibold rounded-full backdrop-blur-sm">
            <Play className="mr-2 fill-white w-4 h-4" /> Watch Trailer
          </Button>
        </div>

        {/* Floating UI Elements (Video-like feel) */}
        <div className="relative w-full max-w-5xl mt-20 group animate-slide-up delay-300">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="relative bg-[#0a0f1d] rounded-2xl border border-white/10 overflow-hidden shadow-2xl min-h-[400px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-purple-600/20" />
            <img
              src="https://images.unsplash.com/photo-1581291518062-c9a79e7dfc8b?q=80&w=2070&auto=format&fit=crop"
              alt="UI UX Design Preview"
              className="w-full h-auto object-cover opacity-60 group-hover:scale-[1.02] transition-smooth duration-1000"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="relative z-10 flex flex-col items-center gap-4">
               <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center animate-pulse-glow">
                  <Play className="w-8 h-8 text-primary fill-primary" />
               </div>
               <span className="text-sm font-medium tracking-widest text-primary">WATCH REEL</span>
            </div>
            {/* Overlay Scan Line Effect */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent h-20 w-full animate-scan pointer-events-none" />
          </div>

          {/* Floating Cards */}
          <div className="absolute -top-10 -right-10 hidden lg:block animate-float">
            <Card className="p-4 bg-white/5 backdrop-blur-xl border-white/10 text-white w-48 shadow-2xl">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-pink-500 rounded-lg"><Palette className="w-4 h-4" /></div>
                <span className="text-xs font-bold">Prototypes</span>
              </div>
              <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-pink-500 w-[85%]" />
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((m, i) => (
            <div key={i} className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-smooth overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <div className="relative z-10">
                <div className="mb-4 text-primary group-hover:scale-110 transition-transform">{m.icon}</div>
                <h3 className="text-xl font-bold mb-2">{m.title}</h3>
                <p className="text-gray-400 text-sm">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-20 border-t border-white/5 bg-gradient-to-b from-transparent to-primary/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Master Industry Tools</h2>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
             <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#F24E1E] rounded-lg" />
                <span className="font-bold text-xl">Figma</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#FF61F6] rounded-lg" />
                <span className="font-bold text-xl">Adobe XD</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#F7B500] rounded-lg" />
                <span className="font-bold text-xl">Sketch</span>
             </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-20 px-6 border-t border-white/5 text-center relative">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6">Ready to start your creative journey?</h2>
          <p className="text-gray-400 mb-10">Join Raj Multimedia Education and transform your passion into a career. Our expert-led training in Gujarat is designed for success.</p>
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 inline-block text-left mb-10 backdrop-blur-md">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium">Free Demo Session Available</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Inquiry</p>
                  <p className="text-lg font-bold">+91 87587 48787</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg font-bold">Rajkot, Gujarat</p>
                </div>
              </div>
            </div>
          </div>
          <br />
          <Button size="lg" className="rounded-full px-12 bg-primary hover:bg-primary/90 text-white shadow-glow">
            Book My Demo
          </Button>
          <div className="mt-20 text-gray-600 text-sm">
            © {new Date().getFullYear()} RAJ MULTIMEDIA EDUCATION. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
