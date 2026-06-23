import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layout, Palette, MousePointer2, Layers, Cpu, Globe } from "lucide-react";

const courses = [
  {
    title: "Visual Design Foundations",
    description: "Master color theory, typography, and grid systems for pixel-perfect interfaces.",
    icon: Palette,
    tag: "Fundamentals"
  },
  {
    title: "Interaction Architecture",
    description: "Build intuitive user flows and complex interactive prototypes that feel alive.",
    icon: MousePointer2,
    tag: "Advanced"
  },
  {
    title: "Design Systems",
    description: "Learn to build and scale modular component libraries for enterprise applications.",
    icon: Layers,
    tag: "Architecture"
  },
  {
    title: "User Experience Research",
    description: "Master user testing, empathy mapping, and data-driven design decisions.",
    icon: Layout,
    tag: "Strategy"
  },
  {
    title: "Motion & Micro-interactions",
    description: "Add life to your designs with cinematic animations and smooth transitions.",
    icon: Cpu,
    tag: "Performance"
  },
  {
    title: "Responsive Ecosystems",
    description: "Design seamless experiences across web, mobile, and wearable platforms.",
    icon: Globe,
    tag: "Mastery"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Elite UI/UX Curriculum</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our program is meticulously crafted to transform you into a top 1% designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="group hover:border-primary/50 transition-bounce hover:shadow-card bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                    <course.icon size={24} />
                  </div>
                  <Badge variant="secondary" className="bg-secondary/50">{course.tag}</Badge>
                </div>
                <CardTitle className="text-2xl">{course.title}</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {course.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary/50 group-hover:bg-primary transition-smooth"
                    style={{ width: `${(index + 1) * 15}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
