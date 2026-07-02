import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Palette, MousePointer2, Layout, Smartphone, Layers, Workflow } from 'lucide-react';

const modules = [
  {
    title: "Design Fundamentals",
    description: "Color theory, typography, and visual hierarchy essentials.",
    icon: Palette,
    color: "from-blue-500/20 to-blue-600/20",
    iconColor: "text-blue-500"
  },
  {
    title: "User Psychology",
    description: "Understanding user behavior and creating intuitive flows.",
    icon: MousePointer2,
    color: "from-purple-500/20 to-purple-600/20",
    iconColor: "text-purple-500"
  },
  {
    title: "Wireframing & Prototyping",
    description: "Bringing ideas to life with high-fidelity interactive prototypes.",
    icon: Layout,
    color: "from-emerald-500/20 to-emerald-600/20",
    iconColor: "text-emerald-500"
  },
  {
    title: "Mobile-First Design",
    description: "Crafting responsive experiences across all device sizes.",
    icon: Smartphone,
    color: "from-orange-500/20 to-orange-600/20",
    iconColor: "text-orange-500"
  },
  {
    title: "Component Systems",
    description: "Building scalable and reusable design systems.",
    icon: Layers,
    color: "from-pink-500/20 to-pink-600/20",
    iconColor: "text-pink-500"
  },
  {
    title: "Workflow Optimization",
    description: "Mastering tools and industry-standard collaboration processes.",
    icon: Workflow,
    color: "from-cyan-500/20 to-cyan-600/20",
    iconColor: "text-cyan-500"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 px-6 bg-slate-950/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Elite Curriculum</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our comprehensive program is designed to take you from beginner to industry professional in record time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => (
            <Card key={index} className="group relative overflow-hidden bg-slate-900/40 border-white/5 hover:border-primary/30 transition-smooth">
              <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                <module.icon className="w-24 h-24" />
              </div>

              <CardHeader>
                <div className={`w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4 transition-bounce group-hover:scale-110 group-hover:bg-primary/20 ${module.iconColor}`}>
                  <module.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{module.title}</CardTitle>
                <CardDescription className="text-slate-400 group-hover:text-slate-300 transition-colors">
                  {module.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-0 bg-primary group-hover:w-full transition-all duration-700 ease-out" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
