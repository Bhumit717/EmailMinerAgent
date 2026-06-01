import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Food Delivery App",
    category: "Mobile UX",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
    color: "from-orange-500/80 to-red-500/80"
  },
  {
    title: "Fintech Dashboard",
    category: "Web UI",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    color: "from-blue-500/80 to-cyan-500/80"
  },
  {
    title: "Health & Fitness",
    category: "App Design",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=80",
    color: "from-green-500/80 to-emerald-500/80"
  },
  {
    title: "E-commerce Experience",
    category: "Web Design",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80",
    color: "from-purple-500/80 to-pink-500/80"
  }
];

export const Portfolio = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Student Work Showcase</h2>
            <p className="text-gray-400">
              Behold the exceptional projects crafted by our students during their UI/UX journey.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
          >
            View All Projects
          </motion.button>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative aspect-video rounded-3xl overflow-hidden group cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8`}>
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white/80 text-sm font-medium mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                    {project.title}
                    <ExternalLink className="h-5 w-5" />
                  </h3>
                </div>
              </div>
              <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs border border-white/10">
                Case Study
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
