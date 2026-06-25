import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Paintbrush, Layout, Users, Zap, Palette, MousePointer2 } from 'lucide-react';

const modules = [
  {
    title: "Design Fundamentals",
    description: "Master color theory, typography, and visual hierarchy for impactful designs.",
    icon: Palette,
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    title: "User Research",
    description: "Learn to understand users through interviews, surveys, and persona creation.",
    icon: Users,
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Wireframing & Prototyping",
    description: "Transform ideas into interactive prototypes with industry-standard tools.",
    icon: Layout,
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    title: "Interaction Design",
    description: "Create seamless user flows and engaging micro-interactions.",
    icon: MousePointer2,
    color: "from-green-500/20 to-emerald-500/20"
  },
  {
    title: "Visual Design",
    description: "Polish your interfaces with modern design trends and pixel-perfect detail.",
    icon: Paintbrush,
    color: "from-indigo-500/20 to-blue-500/20"
  },
  {
    title: "Design Systems",
    description: "Build scalable component libraries and maintain consistency at scale.",
    icon: Zap,
    color: "from-yellow-500/20 to-orange-500/20"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Comprehensive Curriculum</h2>
          <p className="text-muted-foreground text-lg">
            Everything you need to go from a beginner to a professional UI/UX designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <Card key={index} className="group relative overflow-hidden border-border/50 bg-card hover:border-primary/30 transition-smooth hover:-translate-y-1">
              <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce">
                  <module.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{module.title}</CardTitle>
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

      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_400px_at_50%_50%,hsl(var(--primary)/0.03),transparent)] pointer-events-none" />
    </section>
  );
};
