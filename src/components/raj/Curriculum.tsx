import { Card, CardContent } from "@/components/ui/card";
import { Search, Layout, Palette, MousePointer2, Smartphone, CheckCircle2 } from "lucide-react";

export const Curriculum = () => {
  const modules = [
    {
      title: "Research & Analysis",
      desc: "Learn how to conduct user research, competitor analysis, and create impactful user personas.",
      icon: <Search className="w-6 h-6" />
    },
    {
      title: "Wireframing & Prototyping",
      desc: "Transform ideas into interactive wireframes and prototypes using industry-standard tools.",
      icon: <Layout className="w-6 h-6" />
    },
    {
      title: "UI Design Principles",
      desc: "Master color psychology, typography, and visual hierarchy to create stunning interfaces.",
      icon: <Palette className="w-6 h-6" />
    },
    {
      title: "Interaction Design",
      desc: "Understand how users interact with digital products and design for optimal engagement.",
      icon: <MousePointer2 className="w-6 h-6" />
    },
    {
      title: "Platform Specifics",
      desc: "Deep dive into Android and iOS design guidelines and responsive web design.",
      icon: <Smartphone className="w-6 h-6" />
    },
    {
      title: "Portfolio Making",
      desc: "Build a professional portfolio with real-world case studies to showcase your skills.",
      icon: <CheckCircle2 className="w-6 h-6" />
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Course Curriculum</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Master every step of the design process, from initial research to high-fidelity prototyping and testing.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, i) => (
            <Card key={i} className="group hover:border-primary/50 transition-smooth hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-smooth">
                  <div className="text-muted-foreground group-hover:text-primary transition-smooth">
                    {module.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">{module.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {module.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
