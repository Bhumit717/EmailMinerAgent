import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, MousePointer2, Layout, Zap, Layers, Globe } from "lucide-react";

const courses = [
  {
    title: "Visual Design",
    description: "Master color theory, typography, and layout principles to create stunning interfaces.",
    icon: Palette,
    delay: "0.1s"
  },
  {
    title: "Interaction Design",
    description: "Create meaningful experiences through intuitive user flows and micro-interactions.",
    icon: MousePointer2,
    delay: "0.2s"
  },
  {
    title: "Wireframing",
    description: "Structure complex digital products with precision and strategic information architecture.",
    icon: Layout,
    delay: "0.3s"
  },
  {
    title: "Prototyping",
    description: "Bring your designs to life with advanced prototyping in Figma and Adobe XD.",
    icon: Zap,
    delay: "0.4s"
  },
  {
    title: "Design Systems",
    description: "Build scalable and consistent component libraries for modern applications.",
    icon: Layers,
    delay: "0.5s"
  },
  {
    title: "Web Platforms",
    description: "Understand the technical constraints and possibilities across different digital platforms.",
    icon: Globe,
    delay: "0.6s"
  }
];

const Curriculum = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="container px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Master Our Curriculum</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive UI/UX program is designed to take you from a beginner to a professional industry-ready designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="group border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-bounce animate-reveal overflow-hidden" style={{ animationDelay: course.delay }}>
              <div className="shimmer-overlay opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <course.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl font-bold">{course.title}</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Decorative Scan Line */}
      <div className="scan-line top-0" />
      <div className="scan-line bottom-0" />
    </section>
  );
};

export default Curriculum;
