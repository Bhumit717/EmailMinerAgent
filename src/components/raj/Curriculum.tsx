import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layout, Palette, Users, Zap } from "lucide-react";

const courses = [
  {
    title: "Cinematic UI Design",
    description: "Learn to create breathtaking user interfaces with depth, lighting, and advanced motion.",
    icon: Palette,
    delay: "0.2s"
  },
  {
    title: "User Experience Strategy",
    description: "Master the psychology of design and build products that resonate with global audiences.",
    icon: Users,
    delay: "0.4s"
  },
  {
    title: "Interaction Dynamics",
    description: "Craft seamless micro-interactions and transitions that make products feel alive.",
    icon: Zap,
    delay: "0.6s"
  },
  {
    title: "Multi-Platform Systems",
    description: "Scale your design language across Web, Mobile, and emerging spatial interfaces.",
    icon: Layout,
    delay: "0.8s"
  }
];

const Curriculum = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-muted/30">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Expert Curriculum</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <Card
              key={index}
              className="group bg-background/50 backdrop-blur-md border-primary/10 hover:border-primary/40 transition-bounce hover:shadow-glow hover:-translate-y-2 animate-reveal"
              style={{ animationDelay: course.delay, opacity: 0 }}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <course.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{course.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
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

export default Curriculum;
