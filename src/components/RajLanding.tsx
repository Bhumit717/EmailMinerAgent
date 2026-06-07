import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Monitor,
  Smartphone,
  Palette,
  Layers,
  Zap,
  ArrowRight,
  Play,
  Users,
  Award,
  BookOpen
} from 'lucide-react';

const RajLanding = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/10 rounded-full blur-[120px] animate-float" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-8 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-glow">
            <span className="text-xl font-bold italic">R</span>
          </div>
          <span className="text-xl font-semibold tracking-tight">Raj Multimedia</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#" className="hover:text-white transition-smooth">Courses</a>
          <a href="#" className="hover:text-white transition-smooth">Portfolio</a>
          <a href="#" className="hover:text-white transition-smooth">About</a>
          <a href="#" className="hover:text-white transition-smooth">Contact</a>
        </div>
        <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10 text-white transition-smooth">
          Enroll Now
        </Button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="flex flex-col items-center text-center space-y-8 animate-reveal">
          <Badge variant="outline" className="px-4 py-1.5 border-primary/30 bg-primary/5 text-primary text-sm font-medium rounded-full mb-4">
            Master the Art of Experience
          </Badge>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter leading-tight max-w-4xl">
            Next-Level <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">UI/UX Design</span> Academy
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed">
            Elevate your creative career with Raj Multimedia Education. Master industry-standard tools and design thinking processes that define the future of digital products.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 shadow-glow transition-bounce">
              Start Learning <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="ghost" className="h-14 px-8 text-lg font-semibold text-white/80 hover:text-white hover:bg-white/5">
              View Curriculum
            </Button>
          </div>
        </div>

        {/* Video Feature Section */}
        <div className="mt-32 relative group animate-slide-up">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/50 to-blue-600/50 rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition-smooth duration-1000" />
          <Card className="relative bg-black/40 border-white/10 backdrop-blur-xl rounded-[2rem] overflow-hidden">
            <div className="aspect-video w-full relative flex items-center justify-center">
              {/* This represents the "Ad Video" container */}
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-primary/20 z-10" />
              <div className="relative z-20 flex flex-col items-center gap-6">
                <div className="w-24 h-24 bg-primary/90 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition-bounce shadow-glow group/play">
                  <Play className="w-10 h-10 fill-white ml-1" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight">Watch Our UI/UX Showcase</h3>
              </div>

              {/* Decorative "Scanning" effect */}
              <div className="absolute inset-0 w-full h-[2px] bg-primary/40 shadow-[0_0_15px_rgba(0,183,255,0.5)] z-20 animate-scan pointer-events-none" />

              {/* Background Mockup Visuals (Abstract) */}
              <div className="absolute inset-0 opacity-40 mix-blend-overlay">
                <div className="grid grid-cols-3 gap-4 p-8 h-full">
                   {[1,2,3,4,5,6].map(i => (
                     <div key={i} className="bg-white/5 rounded-xl border border-white/10 h-full flex items-center justify-center animate-pulse" style={{ animationDelay: `${i * 200}ms` }}>
                        <Monitor className="w-8 h-8 text-white/10" />
                     </div>
                   ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats / Proof */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 py-12 border-y border-white/5">
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">5000+</div>
            <div className="text-sm text-white/40 uppercase tracking-widest">Students Trained</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">15+</div>
            <div className="text-sm text-white/40 uppercase tracking-widest">Expert Mentors</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">98%</div>
            <div className="text-sm text-white/40 uppercase tracking-widest">Placement Rate</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">50+</div>
            <div className="text-sm text-white/40 uppercase tracking-widest">Live Projects</div>
          </div>
        </div>

        {/* Course Pillars */}
        <div className="mt-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Master Every Dimension</h2>
            <p className="text-white/50">Our comprehensive curriculum covers the entire design lifecycle.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Users className="w-6 h-6 text-primary" />}
              title="User Research"
              description="Learn to empathize with users, conduct interviews, and map journeys to find real problems."
            />
            <FeatureCard
              icon={<Palette className="w-6 h-6 text-primary" />}
              title="Visual Design"
              description="Master color theory, typography, and layout principles to create stunning interfaces."
            />
            <FeatureCard
              icon={<Zap className="w-6 h-6 text-primary" />}
              title="Prototyping"
              description="Bring designs to life with Figma and Adobe XD. Create interactive flows that feel real."
            />
            <FeatureCard
              icon={<Smartphone className="w-6 h-6 text-primary" />}
              title="Mobile First"
              description="Design for the palm of the hand. Understand iOS and Android design systems deeply."
            />
            <FeatureCard
              icon={<Layers className="w-6 h-6 text-primary" />}
              title="Design Systems"
              description="Build scalable component libraries that maintain consistency across large platforms."
            />
            <FeatureCard
              icon={<Award className="w-6 h-6 text-primary" />}
              title="Certification"
              description="Get a government recognized certificate by NSDC / Skill India upon completion."
            />
          </div>
        </div>

        {/* Footer Cta */}
        <div className="mt-40 text-center py-20 rounded-[3rem] bg-gradient-to-b from-primary/10 to-transparent border border-primary/20 relative overflow-hidden">
           <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
           <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to start your journey?</h2>
           <Button size="lg" className="h-16 px-12 text-xl font-bold bg-primary hover:bg-primary/90 shadow-glow rounded-full">
              Join the Next Batch
           </Button>
        </div>
      </main>

      <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-white/5 text-white/30 text-sm flex flex-col md:flex-row justify-between items-center gap-8">
        <div>© 2024 Raj Multimedia Education. All rights reserved.</div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-smooth">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-smooth">Terms of Service</a>
          <a href="#" className="hover:text-white transition-smooth">Instagram</a>
          <a href="#" className="hover:text-white transition-smooth">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <Card className="p-8 bg-white/5 border-white/10 hover:border-primary/50 hover:bg-white/[0.08] transition-smooth group">
    <div className="mb-6 p-3 bg-primary/10 rounded-2xl w-fit group-hover:scale-110 transition-bounce">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-white/40 leading-relaxed">{description}</p>
  </Card>
);

export default RajLanding;
