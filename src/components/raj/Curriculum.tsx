import React from 'react';
import { Layout, Palette, MousePointer2, Smartphone } from 'lucide-react';

const courses = [
  {
    title: "Visual Design",
    description: "Master color theory, typography, and layout principles for stunning interfaces.",
    icon: Palette,
    color: "from-blue-500/20 to-blue-600/20",
    borderColor: "border-blue-500/20"
  },
  {
    title: "User Experience",
    description: "Deep dive into user research, wireframing, and interactive prototyping workflows.",
    icon: Layout,
    color: "from-purple-500/20 to-purple-600/20",
    borderColor: "border-purple-500/20"
  },
  {
    title: "Interaction Design",
    description: "Create seamless micro-interactions and animations that delight users.",
    icon: MousePointer2,
    color: "from-emerald-500/20 to-emerald-600/20",
    borderColor: "border-emerald-500/20"
  },
  {
    title: "Mobile First",
    description: "Learn responsive design patterns for the modern mobile-centric web ecosystem.",
    icon: Smartphone,
    color: "from-amber-500/20 to-amber-600/20",
    borderColor: "border-amber-500/20"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-slate-950 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16 animate-reveal">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Our <span className="text-primary">Curriculum</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Comprehensive modules designed to take you from a beginner to a professional designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => (
            <div
              key={idx}
              className={`group relative p-8 rounded-2xl border ${course.borderColor} bg-slate-900/50 hover:bg-slate-900 transition-smooth overflow-hidden cursor-default`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10 space-y-4">
                <div className="p-3 rounded-xl bg-slate-800 w-fit group-hover:scale-110 transition-bounce">
                  <course.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white">{course.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {course.description}
                </p>
              </div>

              {/* Shimmer effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute inset-0 shimmer-overlay" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
