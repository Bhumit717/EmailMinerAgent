import { motion } from 'framer-motion';
import { Rocket, Trophy, Briefcase, GraduationCap } from 'lucide-react';

const features = [
  {
    title: "Project-Based Learning",
    description: "Work on real-world case studies and build a portfolio that gets you hired.",
    icon: <Rocket className="h-8 w-8" />,
  },
  {
    title: "Industry Experts",
    description: "Learn from top-tier designers working in leading tech companies.",
    icon: <Trophy className="h-8 w-8" />,
  },
  {
    title: "100% Placement Support",
    description: "Resume building, mock interviews, and direct referrals to hiring partners.",
    icon: <Briefcase className="h-8 w-8" />,
  },
  {
    title: "Modern Tools",
    description: "Master industry-standard tools like Figma, Adobe XD, and Framer.",
    icon: <GraduationCap className="h-8 w-8" />,
  }
];

export const Features = () => {
  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
              whileTap={{ scale: 0.98 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 transition-colors cursor-pointer group"
            >
              <div className="mb-6 text-purple-500 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
