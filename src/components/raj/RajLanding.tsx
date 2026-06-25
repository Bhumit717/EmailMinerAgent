import React from 'react';
import { Hero } from './Hero';
import { Curriculum } from './Curriculum';
import { VideoSection } from './VideoSection';
import { Button } from "@/components/ui/button";
import { Github, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const RajLanding = () => {
  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
              <span className="text-white font-bold">R</span>
            </div>
            <span className="text-white font-bold text-lg tracking-tight">Raj Multimedia</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">Courses</a>
            <a href="#" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">Students</a>
            <a href="#" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">About</a>
            <Button size="sm" className="bg-primary hover:bg-primary-glow text-white border-none shadow-glow transition-bounce">
              Enroll Now
            </Button>
          </div>
        </div>
      </nav>

      <main>
        <Hero />
        <VideoSection />
        <Curriculum />
      </main>

      <footer className="bg-slate-950 text-white py-16 border-t border-white/5">
        <div className="container px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                  <span className="text-white font-bold">R</span>
                </div>
                <span className="font-bold text-lg">Raj Multimedia</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Empowering the next generation of digital designers with industry-ready skills and creative excellence.
              </p>
              <div className="flex items-center gap-4">
                <Twitter className="w-5 h-5 text-slate-400 hover:text-primary cursor-pointer transition-colors" />
                <Linkedin className="w-5 h-5 text-slate-400 hover:text-primary cursor-pointer transition-colors" />
                <Github className="w-5 h-5 text-slate-400 hover:text-primary cursor-pointer transition-colors" />
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold">Quick Links</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="hover:text-primary cursor-pointer transition-colors">UI Design Course</li>
                <li className="hover:text-primary cursor-pointer transition-colors">UX Research</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Advanced Prototyping</li>
                <li className="hover:text-primary cursor-pointer transition-colors">Visual Design</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold">Contact</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary" />
                  +91 98765 43210
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-primary" />
                  info@rajmultimedia.edu
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-primary" />
                  New Delhi, India
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold">Newsletter</h4>
              <p className="text-sm text-slate-400">Stay updated with the latest design trends and course updates.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="bg-white/5 border border-white/10 rounded px-3 py-2 text-sm w-full focus:outline-none focus:border-primary transition-colors"
                />
                <Button size="sm">Join</Button>
              </div>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 text-center text-slate-500 text-xs">
            © {new Date().getFullYear()} Raj Multimedia Education. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RajLanding;
