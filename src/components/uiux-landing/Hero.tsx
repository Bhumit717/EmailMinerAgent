import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Play, MousePointer2, Layout, Smartphone } from 'lucide-react';

export const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] },
    },
  };

  const floatingVariants = {
    animate: {
      y: [0, -20, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-white py-20">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container relative z-10 mx-auto px-4 text-center"
      >
        <motion.div variants={itemVariants} className="inline-block mb-4">
          <span className="px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium tracking-wider uppercase">
            Raj Multimedia Education
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-gray-500"
        >
          Master the Art of <br />
          <span className="text-purple-500">UI/UX Design</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed"
        >
          Elevate your career with India's most comprehensive UI/UX Designing course.
          Learn to craft stunning digital experiences that captivate users.
        </motion.p>

        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 h-14 text-lg rounded-full group">
            Start Learning
            <Play className="ml-2 h-5 w-5 fill-current group-hover:scale-110 transition-transform" />
          </Button>
          <Button size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white px-8 h-14 text-lg rounded-full">
            View Curriculum
          </Button>
        </motion.div>

        {/* Floating Icons/Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none hidden lg:block">
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="absolute top-1/4 left-10 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10"
          >
            <MousePointer2 className="h-8 w-8 text-purple-500" />
          </motion.div>
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="absolute bottom-1/4 right-10 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10"
            style={{ animationDelay: '1s' }}
          >
            <Layout className="h-8 w-8 text-blue-500" />
          </motion.div>
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="absolute top-1/3 right-20 p-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10"
            style={{ animationDelay: '2s' }}
          >
            <Smartphone className="h-8 w-8 text-pink-500" />
          </motion.div>
        </div>
      </motion.div>

      {/* Video Mockup Frame */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-5xl px-4 translate-y-1/2"
      >
        <div className="aspect-video bg-gradient-to-br from-purple-900/40 to-blue-900/40 rounded-t-3xl border-t border-x border-white/20 backdrop-blur-xl shadow-2xl flex items-center justify-center group cursor-pointer">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
             <Play className="h-10 w-10 text-white fill-current" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
