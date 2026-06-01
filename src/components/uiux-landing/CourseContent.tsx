import { motion } from 'framer-motion';
import { CheckCircle2, Figma, Palette, Users, Zap, Layout, Monitor, Smartphone } from 'lucide-react';

const modules = [
  {
    title: "Introduction to UI/UX",
    description: "Foundations of design thinking, user-centered design, and industry standard workflows.",
    icon: <Users className="h-6 w-6" />,
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "Research & Analysis",
    description: "User personas, empathy mapping, competitor analysis, and user journey mapping.",
    icon: <Zap className="h-6 w-6" />,
    color: "bg-purple-500/10 text-purple-500"
  },
  {
    title: "Visual Design Systems",
    description: "Typography, color psychology, grid systems, and layout principles.",
    icon: <Palette className="h-6 w-6" />,
    color: "bg-pink-500/10 text-pink-500"
  },
  {
    title: "Wireframing & Prototyping",
    description: "Mastering Figma and Adobe XD for low-fidelity and high-fidelity interactive prototypes.",
    icon: <Figma className="h-6 w-6" />,
    color: "bg-orange-500/10 text-orange-500"
  },
  {
    title: "Responsive Design",
    description: "Designing for Web, Android, and iOS ecosystems with accessibility in mind.",
    icon: <Smartphone className="h-6 w-6" />,
    color: "bg-green-500/10 text-green-500"
  },
  {
    title: "Portfolio Development",
    description: "Building a professional case study and personal portfolio for job readiness.",
    icon: <Layout className="h-6 w-6" />,
    color: "bg-indigo-500/10 text-indigo-500"
  }
];

export const CourseContent = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Comprehensive Curriculum</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A 3-month intensive program designed to take you from beginner to professional UI/UX Designer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-colors group"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${module.color} group-hover:scale-110 transition-transform`}>
                {module.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{module.title}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                {module.description}
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 className="h-4 w-4 text-purple-500" />
                  Live Projects
                </li>
                <li className="flex items-center gap-2 text-sm text-gray-500">
                  <CheckCircle2 className="h-4 w-4 text-purple-500" />
                  Industry Mentorship
                </li>
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 rounded-3xl bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
              <Monitor className="h-8 w-8 text-purple-400" />
            </div>
            <div>
              <h4 className="text-2xl font-bold">NSDC Certified Course</h4>
              <p className="text-gray-400">Get recognized by Skill India and National Skill Development Corporation.</p>
            </div>
          </div>
          <div className="flex -space-x-4">
            {/* Mock badges */}
            <div className="w-20 h-20 bg-white rounded-full border-4 border-[#0a0a0a] flex items-center justify-center text-[#0a0a0a] font-bold text-xs text-center p-2">NSDC</div>
            <div className="w-20 h-20 bg-orange-500 rounded-full border-4 border-[#0a0a0a] flex items-center justify-center text-white font-bold text-xs text-center p-2">Skill India</div>
          </div>
        </div>
      </div>
    </section>
  );
};
