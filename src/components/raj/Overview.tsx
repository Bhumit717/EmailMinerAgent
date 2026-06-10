import { Card, CardContent } from "@/components/ui/card";
import { Palette, MousePointer2, Layout, Zap } from "lucide-react";

const features = [
  {
    icon: <Palette className="h-6 w-6 text-primary" />,
    title: "Visual Design",
    description: "Master typography, color theory, and layout design to create stunning interfaces."
  },
  {
    icon: <MousePointer2 className="h-6 w-6 text-primary" />,
    title: "Interaction Design",
    description: "Learn how users interact with products and create seamless digital experiences."
  },
  {
    icon: <Layout className="h-6 w-6 text-primary" />,
    title: "Wireframing",
    description: "Build low and high fidelity wireframes using industry standard tools like Figma."
  },
  {
    icon: <Zap className="h-6 w-6 text-primary" />,
    title: "Prototyping",
    description: "Transform static designs into interactive prototypes for testing and validation."
  }
];

export const Overview = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Master Every Aspect</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive curriculum covers everything you need to become a world-class UI/UX designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="group relative border-primary/10 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-smooth overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary transform -translate-x-full group-hover:translate-x-0 transition-smooth" />
              <CardContent className="pt-8">
                <div className="mb-4 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-smooth">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
              <div className="absolute inset-0 pointer-events-none border border-primary/0 group-hover:border-primary/20 rounded-lg transition-smooth" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
