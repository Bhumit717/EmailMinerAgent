import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Layout, Palette, MousePointer2, Zap, Layers, Smartphone } from "lucide-react";

const modules = [
  {
    title: "Design Principles",
    description: "Master typography, color theory, and layout composition for stunning interfaces.",
    icon: Palette,
    color: "text-blue-500",
  },
  {
    title: "User Research",
    description: "Learn to understand user behavior and create data-driven design solutions.",
    icon: MousePointer2,
    color: "text-purple-500",
  },
  {
    title: "Wireframing",
    description: "Build the architectural foundation of your digital products with precision.",
    icon: Layout,
    color: "text-emerald-500",
  },
  {
    title: "Prototyping",
    description: "Bring designs to life with interactive prototypes that feel like real products.",
    icon: Zap,
    color: "text-amber-500",
  },
  {
    title: "Mobile UX",
    description: "Specialized techniques for designing seamless mobile-first experiences.",
    icon: Smartphone,
    color: "text-rose-500",
  },
  {
    title: "Design Systems",
    description: "Build scalable component libraries that maintain consistency across platforms.",
    icon: Layers,
    color: "text-indigo-500",
  },
];

export const Curriculum = () => {
  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-glow">Comprehensive Curriculum</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to go from a beginner to a professional UI/UX designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module, index) => (
            <Card key={index} className="group border-primary/10 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-bounce hover:shadow-glow">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth`}>
                  <module.icon className={`w-6 h-6 ${module.color}`} />
                </div>
                <CardTitle className="text-xl">{module.title}</CardTitle>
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
    </section>
  );
};
