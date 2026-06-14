import React from 'react';
import Hero from './Hero';
import Curriculum from './Curriculum';
import VideoSection from './VideoSection';
import { Button } from "@/components/ui/button";
import { Sparkles, Mail, Phone, MapPin, Instagram, Youtube, Twitter } from "lucide-react";

const RajLanding = () => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white shadow-glow">R</div>
            <span className="font-bold text-xl tracking-tight">Raj Multimedia</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium hover:text-primary transition-smooth">Curriculum</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-smooth">Showcase</a>
            <a href="#" className="text-sm font-medium hover:text-primary transition-smooth">Contact</a>
            <Button size="sm" className="rounded-full shadow-glow">Enroll Now</Button>
          </div>
        </div>
      </nav>

      <main className="pt-16">
        <Hero />

        {/* Statistics Section */}
        <div className="py-12 border-y border-border/50 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: "Students Trained", value: "15,000+" },
                { label: "Placement Rate", value: "94%" },
                { label: "Design Tools", value: "20+" },
                { label: "Award Wins", value: "12" }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <VideoSection />
        <Curriculum />

        {/* Contact/CTA Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="rounded-[2.5rem] bg-primary p-12 md:p-20 text-white relative overflow-hidden shadow-glow">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary-glow)),transparent)] opacity-50" />
              <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-left">
                  <h2 className="text-4xl md:text-5xl font-bold">Ready to Elevate Your Design Career?</h2>
                  <p className="text-primary-foreground/80 text-lg md:text-xl">
                    Join the next batch of future design leaders. Get 1-on-1 mentorship and build a portfolio that stands out.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button size="lg" variant="secondary" className="h-14 px-8 text-lg rounded-full shadow-lg hover:scale-105 transition-bounce">
                      Register Now
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/30 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-smooth">
                      Schedule a Call
                    </Button>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { icon: Mail, title: "Email Us", info: "admissions@raj.edu" },
                    { icon: Phone, title: "Call Us", info: "+91 98765 43210" },
                    { icon: MapPin, title: "Visit Us", info: "Design Hub, Mumbai, India" },
                    { icon: Sparkles, title: "Inquiry", info: "Get free career counseling" }
                  ].map((item, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm">
                      <item.icon className="w-6 h-6 mb-4 text-white/80" />
                      <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                      <p className="text-white/60 text-sm">{item.info}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center font-bold text-white">R</div>
              <span className="font-bold text-xl tracking-tight">Raj Multimedia</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-smooth"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-smooth"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-primary transition-smooth"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground">
            © 2024 Raj Multimedia Education. All rights reserved. Built with passion for designers.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
