import React, { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  Layout,
  Users,
  Smartphone,
  Zap,
  ArrowRight,
  Sparkles,
  Play,
  CheckCircle2,
  Trophy,
  Target,
  ExternalLink
} from 'lucide-react';

const RajLanding = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-primary/5 blur-[150px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'} ${scrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-b border-white/5 py-3' : ''}`}>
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
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-white transition-smooth rounded-full px-6">Login</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <Badge variant="outline" className="mb-6 px-4 py-1 border-primary/30 bg-primary/5 text-primary animate-reveal">
          <Sparkles className="w-3 h-3 mr-2" /> THE ULTIMATE UI/UX BOOTCAMP 2024
        </Badge>

        <h1 className="text-6xl md:text-9xl font-black mb-6 tracking-tighter leading-none animate-slide-up">
          MASTER THE <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-primary to-purple-500 animate-shimmer bg-[length:200%_auto]">EXPERIENCE</span>
        </h1>

        <p className="max-w-2xl text-gray-400 text-lg md:text-2xl mb-10 animate-slide-up delay-100 font-light">
          We don't just teach design; we build visionaries. Join Rajkot's #1 Multimedia Institute and start your journey today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up delay-200">
          <Button size="lg" className="h-16 px-10 bg-primary hover:bg-primary/90 text-white text-xl font-bold shadow-glow rounded-full group">
            Enroll Now <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="h-16 px-10 border-white/10 bg-white/5 hover:bg-white/10 text-xl font-bold rounded-full backdrop-blur-md">
            View Curriculum
          </Button>
        </div>
      </section>

      {/* AD VIDEO SECTION - Cinematic Feature */}
      <section className="relative py-20 px-6 max-w-6xl mx-auto animate-slide-up delay-300">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">See Life at Raj Multimedia</h2>
          <p className="text-gray-400">A sneak peek into our creative environment and student success.</p>
        </div>

        <div className="group relative aspect-video w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#0a0f1d]">
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent opacity-60 z-10" />

          {/* Placeholder for Video / Ad */}
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
            alt="Raj Multimedia Ad Video"
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
          />

          {/* Video Overlay Elements */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-primary/30 rounded-full blur-xl animate-pulse" />
              <Button size="icon" className="w-24 h-24 rounded-full bg-primary hover:bg-primary/90 shadow-glow group-hover:scale-110 transition-smooth relative z-30">
                <Play className="w-10 h-10 fill-white ml-1" />
              </Button>
            </div>
            <p className="mt-6 text-sm font-bold tracking-[0.2em] text-primary group-hover:tracking-[0.4em] transition-all duration-500 uppercase">Watch Brand Film</p>
          </div>

          {/* Scan Line Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-40 w-full animate-scan pointer-events-none z-30" />

          {/* Glassmorphic Stats Overlay */}
          <div className="absolute bottom-8 left-8 right-8 z-30 grid grid-cols-2 md:grid-cols-4 gap-4">
             {[
               { label: "Graduates", val: "5000+" },
               { label: "Placements", val: "100%" },
               { label: "Projects", val: "12k+" },
               { label: "Awards", val: "45+" }
             ].map((stat, idx) => (
               <div key={idx} className="bg-white/5 backdrop-blur-xl border border-white/10 p-4 rounded-2xl">
                 <p className="text-xs text-gray-500 uppercase font-bold">{stat.label}</p>
                 <p className="text-2xl font-black text-white">{stat.val}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Glassmorphic Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <Badge className="bg-blue-500/20 text-blue-400 mb-4 px-4 py-1 border border-blue-500/30">WHY CHOOSE US</Badge>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight">EXPERIENCE NEXT LEVEL <br /><span className="text-primary">EDUCATION.</span></h2>
          </div>
          <p className="text-gray-400 text-lg md:text-xl max-w-sm">
            We provide industry-standard training with 100% practical approach.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((m, i) => (
            <Card key={i} className="group relative p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:border-primary/50 transition-smooth overflow-hidden backdrop-blur-sm">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="relative z-10">
                <div className="mb-6 w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-glow">
                  {m.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 tracking-tight">{m.title}</h3>
                <p className="text-gray-400 text-base leading-relaxed">{m.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Achievement Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-primary/5 skew-y-3" />
        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <Trophy className="w-8 h-8" />, title: "Industry Leader", desc: "Recognized as the premier design institute in Gujarat for a decade." },
            { icon: <Target className="w-8 h-8" />, title: "Live Projects", desc: "Work on real-world client projects during your course duration." },
            { icon: <CheckCircle2 className="w-8 h-8" />, title: "Expert Faculty", desc: "Learn from designers who have worked with top global brands." }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10 shadow-lg">
                <div className="text-primary">{item.icon}</div>
              </div>
              <h4 className="text-2xl font-bold mb-3">{item.title}</h4>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tools Section */}
      <section className="py-32 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Badge variant="outline" className="mb-8 px-4 py-1 border-white/10 text-gray-400">PROFESSIONAL TOOLKIT</Badge>
          <h2 className="text-4xl md:text-6xl font-black mb-16 tracking-tight">TOOLS YOU'LL MASTER</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-1000">
             {[
               { name: "Figma", color: "#F24E1E" },
               { name: "Adobe XD", color: "#FF61F6" },
               { name: "Photoshop", color: "#31A8FF" },
               { name: "Illustrator", color: "#FF9A00" },
               { name: "After Effects", color: "#9999FF" }
             ].map((tool, idx) => (
               <div key={idx} className="flex flex-col items-center gap-4 group cursor-pointer">
                  <div className={`w-16 h-16 rounded-2xl shadow-xl group-hover:scale-110 transition-transform duration-500`} style={{ backgroundColor: tool.color + '20', border: `1px solid ${tool.color}40` }} />
                  <span className="font-bold text-lg tracking-widest uppercase text-xs">{tool.name}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Final CTA Footer */}
      <footer className="pt-32 pb-12 px-6 border-t border-white/5 text-center relative bg-gradient-to-b from-transparent to-primary/10">
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter">START YOUR <br /><span className="text-primary">LEGACY.</span></h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">Join the next generation of designers. Admissions are now open for the 2024-25 batch in Rajkot.</p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-20">
            <Button size="lg" className="h-20 px-12 bg-primary hover:bg-primary/90 text-white text-2xl font-black shadow-glow rounded-full group w-full md:w-auto">
              BOOK FREE DEMO
            </Button>
            <div className="flex flex-col items-start p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl w-full md:w-auto">
               <div className="flex items-center gap-3 mb-2">
                 <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                 <span className="text-xs font-bold uppercase tracking-widest text-green-500">Live Support</span>
               </div>
               <p className="text-2xl font-black">+91 87587 48787</p>
               <p className="text-sm text-gray-500">Rajkot, Gujarat, India</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-20 text-left">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="text-primary fill-primary w-6 h-6" />
                <span className="font-bold text-xl tracking-tight">RAJ MULTIMEDIA</span>
              </div>
              <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                The most advanced multimedia education hub in Saurashtra. Empowering creative minds since 2012.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary">Courses</h5>
              <ul className="space-y-4 text-sm text-gray-400 font-medium">
                <li className="hover:text-white cursor-pointer transition-colors">UI/UX Design</li>
                <li className="hover:text-white cursor-pointer transition-colors">Graphics Design</li>
                <li className="hover:text-white cursor-pointer transition-colors">2D/3D Animation</li>
                <li className="hover:text-white cursor-pointer transition-colors">Video Editing</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-primary">Connect</h5>
              <ul className="space-y-4 text-sm text-gray-400 font-medium">
                <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2">Instagram <ExternalLink className="w-3 h-3" /></li>
                <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2">YouTube <ExternalLink className="w-3 h-3" /></li>
                <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2">LinkedIn <ExternalLink className="w-3 h-3" /></li>
                <li className="hover:text-white cursor-pointer transition-colors flex items-center gap-2">WhatsApp <ExternalLink className="w-3 h-3" /></li>
              </ul>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-xs font-bold uppercase tracking-[0.2em]">
            <span>© {new Date().getFullYear()} RAJ MULTIMEDIA EDUCATION.</span>
            <span>Made with ❤️ for designers</span>
          </div>
        </div>

        {/* Cinematic Scanline Overlay for Footer */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none" />
      </footer>
    </div>
  );
};

export default RajLanding;
