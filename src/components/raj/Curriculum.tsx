import React from 'react';
import { Card } from "@/components/ui/card";
import { CheckCircle2, Layout, MousePointer2, Palette, Users } from "lucide-react";

const Curriculum = () => {
  const modules = [
    {
      title: "UI Foundations",
      description: "Master color theory, typography, and grid systems for pixel-perfect designs.",
      icon: <Palette className="w-6 h-6 text-primary" />,
      skills: ["Visual Hierarchy", "Layout Systems", "Color Psychology"]
    },
    {
      title: "UX Research",
      description: "Learn to build user personas, conduct interviews, and map customer journeys.",
      icon: <Users className="w-6 h-6 text-blue-400" />,
      skills: ["User Flows", "Wireframing", "Usability Testing"]
    },
    {
      title: "Prototyping",
      description: "Bring your designs to life with advanced animations and interactive components.",
      icon: <MousePointer2 className="w-6 h-6 text-purple-400" />,
      skills: ["Micro-interactions", "High-fidelity Prototyping"]
    },
    {
      title: "Design Systems",
      description: "Build scalable component libraries and documentation for large-scale products.",
      icon: <Layout className="w-6 h-6 text-emerald-400" />,
      skills: ["Tokenization", "Documentation", "Accessibility"]
    }
  ];

  return (
    <section className="py-24 px-4 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white">Advanced Curriculum</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our course is meticulously crafted to transform you from a beginner to an industry-ready UI/UX designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <Card key={index} className="relative p-6 bg-slate-900/50 border-slate-800 hover:border-primary/50 transition-smooth overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-smooth">
                {module.icon}
              </div>
              <div className="mb-4 p-3 rounded-lg bg-slate-800/50 w-fit">
                {module.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{module.title}</h3>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                {module.description}
              </p>
              <ul className="space-y-2">
                {module.skills.map((skill, sIndex) => (
                  <li key={sIndex} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3 h-3 text-primary" />
                    {skill}
                  </li>
                ))}
              </ul>

              {/* Card Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
