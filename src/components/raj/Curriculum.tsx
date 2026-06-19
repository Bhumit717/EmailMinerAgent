import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, MousePointer2, Layout, Zap } from "lucide-react";

const modules = [
  {
    title: "Visual Design",
    description: "Master color theory, typography, and visual hierarchy to create stunning interfaces.",
    icon: Palette,
    color: "text-pink-500",
    bg: "bg-pink-500/10"
  },
  {
    title: "Interaction Design",
    description: "Learn to design seamless interactions and intuitive user flows.",
    icon: MousePointer2,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    title: "Wireframing",
    description: "Translate complex requirements into clear, functional wireframes.",
    icon: Layout,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    title: "Prototyping",
    description: "Bring your designs to life with high-fidelity interactive prototypes.",
    icon: Zap,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-20 px-6 relative">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Our Curriculum</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full shadow-glow" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, i) => (
            <Card key={i} className="group relative border-primary/10 bg-card/50 backdrop-blur-md hover:border-primary/30 transition-all duration-300 hover:-translate-y-2">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${module.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <module.icon className={`w-6 h-6 ${module.color}`} />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{module.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {module.description}
                </p>
              </CardContent>
              {/* Shimmer effect on hover */}
              <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer-overlay" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
