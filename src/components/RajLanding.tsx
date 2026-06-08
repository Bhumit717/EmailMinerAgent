import React from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Palette,
  MousePointer2,
  Layers,
  Video,
  Sparkles,
  ArrowRight,
  Monitor,
  Smartphone,
  CheckCircle2
} from "lucide-react";

const RajLanding = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-glow">
              <Palette className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tight">Raj Multimedia</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
            <a href="#home" className="hover:text-primary transition-smooth">Home</a>
            <a href="#courses" className="hover:text-primary transition-smooth">Courses</a>
            <a href="#portfolio" className="hover:text-primary transition-smooth">Portfolio</a>
            <a href="#contact" className="hover:text-primary transition-smooth">Contact</a>
          </div>
          <Button variant="outline" className="border-primary/20 hover:bg-primary/10 hover:text-primary transition-smooth">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-40 pb-20 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] animate-float [animation-delay:1.5s]" />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="px-4 py-1.5 bg-primary/10 text-primary border-primary/20 animate-reveal opacity-0 [animation-delay:0.1s]">
              Next-Gen UI/UX Education
            </Badge>

            <h1 className="text-6xl md:text-8xl font-bold tracking-tight animate-reveal opacity-0 [animation-delay:0.2s]">
              Master the Art of <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-glow to-primary">
                Digital Experiences
              </span>
            </h1>

            <p className="text-xl text-white/40 max-w-2xl mx-auto leading-relaxed animate-reveal opacity-0 [animation-delay:0.3s]">
              Raj Multimedia Education offers elite training in UI/UX design,
              turning creative visionaries into industry-leading digital architects.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-reveal opacity-0 [animation-delay:0.4s]">
              <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary text-black hover:bg-primary-glow shadow-glow transition-smooth">
                Enroll Now <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-white/10 hover:bg-white/5 transition-smooth">
                Watch Reel <Video className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Cinematic Device Mockup */}
          <div className="mt-24 relative animate-reveal opacity-0 [animation-delay:0.6s]">
            <div className="relative mx-auto max-w-5xl aspect-video rounded-2xl border border-white/10 bg-black/40 backdrop-blur-3xl overflow-hidden shadow-2xl group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              <div className="absolute top-0 left-0 w-full h-full animate-scan opacity-20 bg-gradient-to-b from-transparent via-primary/50 to-transparent pointer-events-none" />

              <div className="relative h-full flex flex-col p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/40" />
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/40">
                    raj-multimedia-design-lab.studio
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10" />
                </div>

                <div className="flex-1 grid grid-cols-12 gap-6">
                  <div className="col-span-8 space-y-6">
                    <div className="h-12 w-3/4 rounded-xl bg-white/5 animate-pulse" />
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-32 rounded-xl bg-white/5 border border-white/5" />
                      <div className="h-32 rounded-xl bg-white/5 border border-white/5" />
                      <div className="h-32 rounded-xl bg-white/5 border border-white/5" />
                    </div>
                    <div className="h-40 rounded-xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20" />
                  </div>
                  <div className="col-span-4 space-y-6">
                    <div className="h-full rounded-xl bg-white/5 border border-white/5 p-4 flex flex-col gap-4">
                      <div className="h-4 w-full rounded-full bg-white/10" />
                      <div className="h-4 w-5/6 rounded-full bg-white/10" />
                      <div className="h-4 w-4/6 rounded-full bg-white/10" />
                      <div className="mt-auto h-12 w-full rounded-xl bg-primary/20 border border-primary/30" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Shimmer Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer-overlay pointer-events-none" />
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-12 -left-12 p-6 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl animate-float [animation-delay:0.5s]">
              <MousePointer2 className="w-6 h-6 text-primary" />
            </div>
            <div className="absolute -bottom-8 -right-8 p-6 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl animate-float [animation-delay:1.2s]">
              <Layers className="w-6 h-6 text-purple-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-32 px-6 bg-[#080808]">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold">Signature Courses</h2>
              <p className="text-white/40 text-lg">Curated curriculum designed by industry veterans to fast-track your career in design.</p>
            </div>
            <Button variant="link" className="text-primary p-0 h-auto text-lg group">
              View All Courses <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "UI/UX Masterclass",
                desc: "Complete end-to-end design process from research to high-fidelity prototyping.",
                icon: <Palette className="w-6 h-6" />,
                duration: "6 Months",
                level: "Intermediate"
              },
              {
                title: "Visual Design Pro",
                desc: "Master typography, color theory, and advanced layout techniques for modern web.",
                icon: <Sparkles className="w-6 h-6" />,
                duration: "3 Months",
                level: "Beginner"
              },
              {
                title: "Interaction Design",
                desc: "Learn to create meaningful animations and transitions that enhance user experience.",
                icon: <MousePointer2 className="w-6 h-6" />,
                duration: "4 Months",
                level: "Advanced"
              }
            ].map((course, idx) => (
              <Card key={idx} className="group relative bg-black/40 border-white/5 p-8 rounded-3xl hover:border-primary/30 transition-smooth overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-black transition-smooth">
                    {course.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
                    <p className="text-white/40 leading-relaxed">{course.desc}</p>
                  </div>
                  <div className="flex items-center gap-4 pt-4 text-xs font-medium text-white/20">
                    <span className="flex items-center gap-1.5"><Monitor className="w-4 h-4" /> {course.duration}</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-primary" /> {course.level}</span>
                  </div>
                </div>
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shimmer-overlay pointer-events-none" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Raj Multimedia Section */}
      <section className="py-32 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Why Choose <br />
                <span className="text-primary">Raj Multimedia?</span>
              </h2>
              <div className="space-y-6">
                {[
                  "Industry-standard portfolio building",
                  "1-on-1 mentorship with senior designers",
                  "Exclusive job placement assistance",
                  "Access to premium design resources"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-6 h-6 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center group-hover:bg-primary transition-smooth">
                      <CheckCircle2 className="w-4 h-4 text-primary group-hover:text-black" />
                    </div>
                    <span className="text-lg text-white/60 group-hover:text-white transition-smooth">{item}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="h-14 px-8 bg-white text-black hover:bg-white/90 transition-smooth">
                Download Brochure
              </Button>
            </div>
            <div className="relative aspect-square">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" />
               <div className="relative h-full w-full rounded-3xl border border-white/10 bg-black/50 backdrop-blur-3xl overflow-hidden flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <Sparkles className="w-16 h-16 text-primary mx-auto animate-float" />
                    <div className="text-4xl font-bold">98%</div>
                    <div className="text-white/40 uppercase tracking-widest text-sm">Placement Success</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 bg-black">
        <div className="container mx-auto px-6 text-center">
          <p className="text-white/40 text-sm">© 2024 Raj Multimedia Education. Elevating UI/UX Design Standards.</p>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
