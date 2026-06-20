import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Palette, MousePointer2, Layout, Zap, Layers, Globe } from 'lucide-react';

const courses = [
  {
    title: 'Visual Design Foundations',
    description: 'Master color theory, typography, and grid systems for modern interfaces.',
    icon: Palette,
    color: 'bg-blue-500/10 text-blue-500'
  },
  {
    title: 'Interaction Design',
    description: 'Learn to create seamless user journeys and intuitive micro-interactions.',
    icon: MousePointer2,
    color: 'bg-purple-500/10 text-purple-500'
  },
  {
    title: 'Prototyping & Flow',
    description: 'Bridge the gap between static designs and interactive reality.',
    icon: Layout,
    color: 'bg-emerald-500/10 text-emerald-500'
  },
  {
    title: 'Cinematic UX',
    description: 'Advanced techniques for high-end animations and spatial interfaces.',
    icon: Zap,
    color: 'bg-amber-500/10 text-amber-500'
  },
  {
    title: 'Design Systems',
    description: 'Build scalable, consistent components for enterprise applications.',
    icon: Layers,
    color: 'bg-rose-500/10 text-rose-500'
  },
  {
    title: 'Global Web Standards',
    description: 'Accessibility, performance, and cross-platform optimization.',
    icon: Globe,
    color: 'bg-cyan-500/10 text-cyan-500'
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Elite Curriculum</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive program covers everything from the basics of design
            to advanced cinematic implementation techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Card key={index} className="group border-primary/10 bg-background/50 backdrop-blur-sm hover:border-primary/30 transition-smooth overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${course.color}`}>
                  <course.icon className="w-6 h-6" />
                </div>
                <CardTitle className="group-hover:text-primary transition-colors">{course.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {course.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
