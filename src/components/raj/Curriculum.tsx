import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Monitor, Smartphone, Layout, UserCircle } from "lucide-react";

const modules = [
  {
    title: "Design Fundamentals",
    icon: Layout,
    topics: ["Color Theory", "Typography", "Grid Systems", "Composition"],
    badge: "Basics"
  },
  {
    title: "User Experience (UX)",
    icon: UserCircle,
    topics: ["User Research", "Wireframing", "Information Architecture", "Usability Testing"],
    badge: "Critical"
  },
  {
    title: "User Interface (UI)",
    icon: Monitor,
    topics: ["Modern Design Systems", "Component Architecture", "Design Handoff", "Figma Advanced"],
    badge: "Advanced"
  },
  {
    title: "Mobile & Interactions",
    icon: Smartphone,
    topics: ["Responsive Design", "Micro-interactions", "Prototyping", "Animation"],
    badge: "Next Level"
  }
];

const Curriculum = () => {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">World-Class Curriculum</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our course is designed by industry experts to take you from a beginner to a job-ready UI/UX professional.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, i) => (
            <Card key={i} className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/40 hover:shadow-glow transition-smooth group">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-bounce">
                    <module.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/20 text-[10px] uppercase tracking-wider">
                    {module.badge}
                  </Badge>
                </div>
                <CardTitle className="text-xl">{module.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {module.topics.map((topic, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-primary/5 border border-primary/10 text-center max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">Plus: Industry Capstone Project</h3>
          <p className="text-muted-foreground mb-6">
            Apply everything you've learned to a real-world project, mentored by professional designers from leading tech companies.
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">12+</div>
              <div className="text-xs uppercase text-muted-foreground font-medium">Weeks</div>
            </div>
            <div className="w-[1px] bg-border/50" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">5+</div>
              <div className="text-xs uppercase text-muted-foreground font-medium">Projects</div>
            </div>
            <div className="w-[1px] bg-border/50" />
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100%</div>
              <div className="text-xs uppercase text-muted-foreground font-medium">Job Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
