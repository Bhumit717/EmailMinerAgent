import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Palette, MousePointer2, Layout, Sparkles, Layers, Figma } from "lucide-react";

const courses = [
  {
    title: "Visual Design",
    description: "Master color theory, typography, and layout principles for stunning interfaces.",
    icon: Palette,
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    title: "UX Research",
    description: "Understand user psychology and behavior to create meaningful experiences.",
    icon: MousePointer2,
    color: "bg-purple-500/10 text-purple-500"
  },
  {
    title: "Interface Design",
    description: "Craft modern, responsive components and design systems that scale.",
    icon: Layout,
    color: "bg-cyan-500/10 text-cyan-500"
  },
  {
    title: "Interaction Design",
    description: "Bring designs to life with micro-interactions and smooth transitions.",
    icon: Sparkles,
    color: "bg-amber-500/10 text-amber-500"
  },
  {
    title: "Prototyping",
    description: "Build high-fidelity interactive prototypes for user testing and handoff.",
    icon: Layers,
    color: "bg-emerald-500/10 text-emerald-500"
  },
  {
    title: "Figma Mastery",
    description: "Unlock the full power of Figma with advanced workflows and plugins.",
    icon: Figma,
    color: "bg-rose-500/10 text-rose-500"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-background px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Design Curriculum</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive learning paths designed to take you from a beginner to a professional UI/UX designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, index) => (
            <Card key={index} className="border-none shadow-soft hover:shadow-card transition-smooth group cursor-pointer overflow-hidden">
              <CardContent className="p-8 space-y-4 relative">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${course.color} transition-bounce group-hover:scale-110`}>
                  <course.icon size={24} />
                </div>
                <h3 className="text-xl font-bold">{course.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-smooth">
                   <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center">
                     <Sparkles className="w-4 h-4 text-primary" />
                   </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
