import { Hero } from '@/components/uiux-landing/Hero';
import { Features } from '@/components/uiux-landing/Features';
import { CourseContent } from '@/components/uiux-landing/CourseContent';
import { Stats } from '@/components/uiux-landing/Stats';
import { Portfolio } from '@/components/uiux-landing/Portfolio';
import { motion, useScroll, useSpring } from 'framer-motion';

const Index = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-[#0a0a0a] min-h-screen selection:bg-purple-500/30 selection:text-purple-200">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-purple-500 z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation Mockup */}
      <nav className="fixed top-0 w-full z-40 border-b border-white/5 bg-[#0a0a0a]/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="text-xl font-bold text-white tracking-tighter">
            RAJ <span className="text-purple-500">MULTIMEDIA</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Courses</a>
            <a href="#" className="hover:text-white transition-colors">Work</a>
            <a href="#" className="hover:text-white transition-colors">About</a>
            <button className="px-5 py-2.5 rounded-full bg-white text-black hover:bg-gray-200 transition-colors">
              Enroll Now
            </button>
          </div>
        </div>
      </nav>

      <Hero />
      <Stats />
      <Features />
      <CourseContent />
      <Portfolio />

      {/* Footer Mockup */}
      <footer className="py-20 border-t border-white/5 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-white mb-6">
            Ready to start your <span className="text-purple-500">Design Journey?</span>
          </div>
          <p className="text-gray-400 mb-10 max-w-lg mx-auto">
            Join the next cohort of UI/UX designers and transform your creative vision into reality.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white/5 border border-white/10 rounded-full px-6 py-3 w-full md:w-80 text-white focus:outline-none focus:border-purple-500 transition-colors"
            />
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-full font-medium transition-colors w-full md:w-auto">
              Get Started
            </button>
          </div>
          <div className="mt-20 text-gray-600 text-sm">
            © {new Date().getFullYear()} Raj Multimedia Education. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Index;
