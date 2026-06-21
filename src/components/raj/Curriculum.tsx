import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Palette, MousePointer2, Layout, Zap } from "lucide-react";

const curriculumItems = [
  {
    title: "Visual Design Foundations",
    description: "Master color theory, typography, and composition to create visually stunning interfaces.",
    icon: Palette,
    badge: "Level 1"
  },
  {
    title: "Interaction Design",
    description: "Learn how to design intuitive user flows and meaningful interactions that delight users.",
    icon: MousePointer2,
    badge: "Level 2"
  },
  {
    title: "Design Systems",
    description: "Build scalable and consistent design systems using modern tools and methodologies.",
    icon: Layout,
    badge: "Level 3"
  },
  {
    title: "Advanced Prototyping",
    description: "Create high-fidelity interactive prototypes with complex animations and transitions.",
    icon: Zap,
    badge: "Mastery"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="max-w-3xl mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Curriculum</h2>
          <p className="text-xl text-muted-foreground">
            A comprehensive journey from design fundamentals to advanced industry techniques.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {curriculumItems.map((item, index) => (
            <Card key={index} className="group border-primary/10 bg-card hover:border-primary/30 transition-smooth overflow-hidden">
              <CardHeader className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-bounce">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/10">
                    {item.badge}
                  </Badge>
                </div>
                <CardTitle className="text-2xl mb-2">{item.title}</CardTitle>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>

              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none" />
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/10 transition-smooth" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
