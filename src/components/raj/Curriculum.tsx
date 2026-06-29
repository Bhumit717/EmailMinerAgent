import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Paintbrush, Layout, Users, Zap, Target, MousePointer2 } from 'lucide-react';

const modules = [
  {
    title: "Visual Design Foundations",
    description: "Master color theory, typography, and layout principles to create stunning visual interfaces.",
    icon: Paintbrush,
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "User Research & Analysis",
    description: "Learn to identify user needs, conduct interviews, and build personas for data-driven design.",
    icon: Users,
    color: "bg-purple-500/10 text-purple-500"
  },
  {
    title: "Prototyping & Interaction",
    description: "Build high-fidelity interactive prototypes that feel like real products using modern tools.",
    icon: Zap,
    color: "bg-amber-500/10 text-amber-500"
  },
  {
    title: "UX Strategy & Mapping",
    description: "Design seamless user journeys, site maps, and wireframes for complex digital ecosystems.",
    icon: Target,
    color: "bg-emerald-500/10 text-emerald-500"
  },
  {
    title: "Information Architecture",
    description: "Organize content logically to ensure users find what they need with minimal effort.",
    icon: Layout,
    color: "bg-rose-500/10 text-rose-500"
  },
  {
    title: "Design Systems",
    description: "Learn to build and maintain scalable design systems for enterprise-grade applications.",
    icon: MousePointer2,
    color: "bg-indigo-500/10 text-indigo-500"
  }
];

const Curriculum = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Our Curriculum</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive program designed to take you from beginner to professional designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <Card key={index} className="group border-primary/5 bg-card/50 backdrop-blur-sm transition-smooth hover:border-primary/20 hover:shadow-glow">
              <CardHeader>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-bounce group-hover:scale-110 ${module.color}`}>
                  <module.icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-bold">{module.title}</CardTitle>
              </CardHeader>
              <CardContent>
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

export default Curriculum;
