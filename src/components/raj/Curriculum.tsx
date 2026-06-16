import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Layout, Palette, MousePointer2, Smartphone, Terminal, Users } from "lucide-react";

const courses = [
  {
    title: "Design Fundamentals",
    description: "Master color theory, typography, and layout principles that form the backbone of great design.",
    icon: Palette,
    tag: "Foundation",
    duration: "4 Weeks"
  },
  {
    title: "Interaction Design",
    description: "Learn how to create intuitive user journeys and meaningful micro-interactions that delight users.",
    icon: MousePointer2,
    tag: "Intermediate",
    duration: "6 Weeks"
  },
  {
    title: "Mobile-First UX",
    description: "Deep dive into mobile design patterns and responsive architectures for modern handheld devices.",
    icon: Smartphone,
    tag: "Specialization",
    duration: "5 Weeks"
  },
  {
    title: "Prototyping & Testing",
    description: "Transform static designs into interactive prototypes and conduct rigorous user testing sessions.",
    icon: Layout,
    tag: "Practical",
    duration: "4 Weeks"
  },
  {
    title: "Design to Code",
    description: "Bridge the gap between design and development by understanding technical constraints and handoffs.",
    icon: Terminal,
    tag: "Technical",
    duration: "3 Weeks"
  },
  {
    title: "User Research",
    description: "Master the art of empathy through interviews, personas, and data-driven design decisions.",
    icon: Users,
    tag: "Strategic",
    duration: "5 Weeks"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 px-4 bg-muted/30 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-reveal">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Professional Curriculum</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive modules designed by industry experts to take you from a
            beginner to a world-class UI/UX designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Card
              key={index}
              className="group border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:shadow-glow hover:-translate-y-1 animate-reveal"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce">
                  <course.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="text-[10px] uppercase tracking-wider font-bold">
                    {course.tag}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-medium">{course.duration}</span>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
