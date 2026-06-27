import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Layout, Palette, Users, Zap, MousePointer2, Smartphone } from 'lucide-react';

const modules = [
  {
    title: "UX Research",
    description: "Master user psychology, interviews, and data-driven personas.",
    icon: Users,
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "UI Design",
    description: "Learn visual hierarchy, typography, and color theory principles.",
    icon: Palette,
    color: "bg-purple-500/10 text-purple-500"
  },
  {
    title: "Wireframing",
    description: "Structure layouts that convert and guide users seamlessly.",
    icon: Layout,
    color: "bg-green-500/10 text-green-500"
  },
  {
    title: "Interaction",
    description: "Create fluid transitions and micro-interactions that delight.",
    icon: MousePointer2,
    color: "bg-yellow-500/10 text-yellow-500"
  },
  {
    title: "Mobile First",
    description: "Design responsive experiences for all screen sizes.",
    icon: Smartphone,
    color: "bg-pink-500/10 text-pink-500"
  },
  {
    title: "Prototyping",
    description: "Bring static designs to life with advanced prototyping.",
    icon: Zap,
    color: "bg-orange-500/10 text-orange-500"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-slate-900 overflow-hidden relative">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Next-Level <span className="text-primary">Curriculum</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our comprehensive UI/UX program is designed to take you from the basics to professional mastery in record time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm hover:border-primary/50 transition-smooth group hover:-translate-y-1">
              <CardContent className="p-8">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${module.color} group-hover:scale-110 transition-transform`}>
                  <module.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{module.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {module.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
};
