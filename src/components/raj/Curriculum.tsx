import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Palette, MousePointer2, Layout, Zap, Users, GraduationCap } from 'lucide-react';

const modules = [
  {
    title: "Visual Design",
    description: "Master typography, color theory, and layout principles for pixel-perfect interfaces.",
    icon: Palette,
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "Interaction Design",
    description: "Create seamless user journeys and intuitive micro-interactions that delight users.",
    icon: MousePointer2,
    color: "bg-purple-500/10 text-purple-500"
  },
  {
    title: "Wireframing & Prototyping",
    description: "Transform ideas into high-fidelity interactive prototypes using industry tools.",
    icon: Layout,
    color: "bg-pink-500/10 text-pink-500"
  },
  {
    title: "Design Systems",
    description: "Build scalable and maintainable design systems for consistent multi-platform products.",
    icon: Zap,
    color: "bg-amber-500/10 text-amber-500"
  },
  {
    title: "User Research",
    description: "Learn to conduct deep research and synthesize insights into actionable design goals.",
    icon: Users,
    color: "bg-emerald-500/10 text-emerald-500"
  },
  {
    title: "Career Mentorship",
    description: "Build a world-class portfolio and get personalized guidance for your design career.",
    icon: GraduationCap,
    color: "bg-orange-500/10 text-orange-500"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-secondary/30 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            A Curriculum Crafted for <span className="text-primary">Excellence</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            From fundamentals to advanced concepts, our course covers everything you need to become a high-demand designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => (
            <Card key={index} className="group border-none bg-card/50 backdrop-blur-sm hover:bg-card transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-2xl ${module.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <module.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{module.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {module.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
