import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { label: "Students Trained", value: "5000+" },
  { label: "Expert Mentors", value: "50+" },
  { label: "Placement Rate", value: "100%" },
  { label: "Courses Offered", value: "20+" }
];

export const Stats = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.8, 1]);

  return (
    <section ref={containerRef} className="py-20 bg-[#0a0a0a]">
      <motion.div
        style={{ opacity, scale }}
        className="container mx-auto px-4"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: index * 0.1
                }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold text-white mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-purple-400 font-medium tracking-wide uppercase text-xs md:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
