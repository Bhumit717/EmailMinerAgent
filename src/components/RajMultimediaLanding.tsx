import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Monitor,
  Palette,
  Layout,
  Users,
  Layers,
  Zap,
  Clock,
  Award,
  Play,
  CheckCircle2,
  ChevronRight,
  Framer,
  PenTool,
  MousePointer2
} from "lucide-react";

const RajMultimediaLanding = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Design Thinking",
      description: "Master the human-centric approach to solving complex problems."
    },
    {
      icon: <Layout className="w-6 h-6 text-primary" />,
      title: "Wireframing",
      description: "Blueprint the user journey with low and high-fidelity wireframes."
    },
    {
      icon: <Layers className="w-6 h-6 text-primary" />,
      title: "Prototyping",
      description: "Breathe life into designs with interactive, clickable prototypes."
    },
    {
      icon: <Palette className="w-6 h-6 text-primary" />,
      title: "Visual Hierarchy",
      description: "Learn typography, color theory, and layout principles."
    }
  ];

  return (
    <div className="min-h-screen bg-[#020817] text-white selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Cinematic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px] animate-pulse delay-700" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/60 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center font-bold text-xl shadow-glow">R</div>
            <span className="font-bold text-xl tracking-tight uppercase">Raj Multimedia</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#home" className="hover:text-primary transition-colors">Home</a>
            <a href="#curriculum" className="hover:text-primary transition-colors">Curriculum</a>
            <a href="#tools" className="hover:text-primary transition-colors">Tools</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white border-none shadow-glow px-6">
            Join Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center space-y-8">
            <Badge className="bg-white/10 text-primary border-primary/20 px-4 py-1 animate-slide-up">
              #1 UI/UX Training Institute
            </Badge>
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] animate-slide-up">
              NEXT LEVEL <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-300">
                UI/UX DESIGN
              </span>
            </h1>
            <p className="max-w-2xl text-lg md:text-xl text-white/60 animate-slide-up delay-100">
              Transform your creative vision into digital reality. Master the art of user-centric design with Raj Multimedia Education's cinematic learning experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-200">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-7 text-lg rounded-full shadow-glow">
                Start Your Journey <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white px-8 py-7 text-lg rounded-full backdrop-blur-sm">
                Watch Demo <Play className="ml-2 w-5 h-5 fill-current" />
              </Button>
            </div>
          </div>
        </div>

        {/* Floating UI Elements Animation */}
        <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 pointer-events-none hidden lg:block">
          <div className="container mx-auto relative h-[600px]">
            <div className="absolute top-20 left-10 w-48 h-32 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl p-4 animate-bounce duration-[4000ms]">
              <div className="w-8 h-8 rounded-full bg-primary/20 mb-3" />
              <div className="w-full h-2 bg-white/10 rounded mb-2" />
              <div className="w-2/3 h-2 bg-white/10 rounded" />
            </div>
            <div className="absolute bottom-20 right-10 w-56 h-40 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl p-4 animate-bounce duration-[5000ms] delay-500">
              <div className="flex justify-between items-center mb-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="w-full h-8 bg-primary/10 rounded-lg flex items-center px-3">
                  <div className="w-20 h-2 bg-primary/30 rounded" />
                </div>
                <div className="w-full h-8 bg-white/5 rounded-lg" />
              </div>
            </div>
            <div className="absolute top-0 right-1/4 w-12 h-12 bg-primary/20 rounded-full blur-xl animate-pulse" />
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white/5 border-y border-white/5 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-1">
              <div className="text-3xl font-bold text-primary">3 Months</div>
              <div className="text-white/40 text-sm uppercase tracking-wider font-medium">Intensive Program</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-white/40 text-sm uppercase tracking-wider font-medium">Job Assistance</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-primary">24/7</div>
              <div className="text-white/40 text-sm uppercase tracking-wider font-medium">Lab Access</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-primary">NSDC</div>
              <div className="text-white/40 text-sm uppercase tracking-wider font-medium">Certified</div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum / Modules */}
      <section id="curriculum" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Comprehensive Curriculum</h2>
            <p className="max-w-2xl text-white/50">
              From design fundamentals to advanced interaction techniques, we cover everything you need to become a industry-ready designer.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white/5 border-white/10 p-8 hover:bg-white/10 transition-smooth group cursor-default">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Ad Video Style Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="relative aspect-video max-w-5xl mx-auto rounded-3xl overflow-hidden group shadow-glow">
            {/* Mock Video Placeholder with scanning line effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-blue-900 flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586717791821-3f44a563cc4c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-50 transition-transform duration-[10s] group-hover:scale-110" />

              {/* Scanning Line Effect */}
              <div className="absolute inset-0 pointer-events-none opacity-20">
                <div className="absolute w-full h-[2px] bg-white top-0 animate-[scan_4s_linear_infinite]" />
              </div>

              <div className="relative z-10 text-center space-y-6">
                <button className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center shadow-glow animate-pulse group-hover:scale-110 transition-transform">
                  <Play size={40} className="ml-2 fill-current" />
                </button>
                <div className="space-y-2">
                  <h3 className="text-2xl md:text-4xl font-bold tracking-tight">Experience the Future</h3>
                  <p className="text-white/70 font-medium">Click to watch our course overview</p>
                </div>
              </div>
            </div>

            {/* UI Overlay in Video */}
            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
              <div className="flex gap-4">
                <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-widest">Live Session</span>
                </div>
              </div>
              <div className="text-right text-xs text-white/50 font-medium">
                ESTABLISHED 2015 <br />
                RAJ MULTIMEDIA EDUCATION
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-12 text-white/40 uppercase tracking-[0.2em]">Master Industry Tools</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60">
            <div className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <Framer className="w-12 h-12" />
              <span className="text-xs font-bold">FIGMA</span>
            </div>
            <div className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <PenTool className="w-12 h-12" />
              <span className="text-xs font-bold">ADOBE XD</span>
            </div>
            <div className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <MousePointer2 className="w-12 h-12" />
              <span className="text-xs font-bold">SKETCH</span>
            </div>
            <div className="flex flex-col items-center gap-3 grayscale hover:grayscale-0 transition-all cursor-pointer">
              <Palette className="w-12 h-12" />
              <span className="text-xs font-bold">PHOTOSHOP</span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto bg-gradient-to-b from-white/10 to-transparent border border-white/10 rounded-[3rem] p-8 md:p-20 text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Level Up?</h2>
            <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
              Enroll today and get a free demo session. Limited seats available for the upcoming batch.
            </p>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <div className="space-y-4">
                <Button size="lg" className="w-full md:w-auto bg-white text-black hover:bg-white/90 px-10 py-8 text-xl font-bold rounded-2xl">
                  Book Free Demo
                </Button>
                <div className="flex items-center justify-center gap-2 text-sm text-white/40">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span>No credit card required</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center font-bold text-lg">R</div>
              <span className="font-bold tracking-tight uppercase">Raj Multimedia</span>
            </div>
            <div className="flex gap-8 text-sm text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Career</a>
            </div>
            <div className="text-white/40 text-sm">
              © 2024 Raj Multimedia Education. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajMultimediaLanding;
