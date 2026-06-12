import { Card } from "@/components/ui/card";
import { Palette, MousePointer2, Layout, Zap } from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Visual Design",
    description: "Master color theory, typography, and cinematic layouts that captivate users."
  },
  {
    icon: MousePointer2,
    title: "Interaction Design",
    description: "Craft seamless transitions and intuitive user journeys for modern platforms."
  },
  {
    icon: Layout,
    title: "Prototyping",
    description: "Build high-fidelity interactive prototypes that look and feel like real products."
  },
  {
    icon: Zap,
    title: "User Research",
    description: "Deep dive into user psychology and data-driven design decision making."
  }
];

export const Overview = () => {
  return (
    <section className="py-24 bg-muted/30 relative">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Elevate Your Design Game</h2>
          <p className="text-muted-foreground text-lg">
            Our comprehensive curriculum is designed to take you from a curious beginner
            to a professional UI/UX designer ready for the global stage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 border-none bg-card hover:bg-card/80 transition-smooth group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-12 -mt-12 group-hover:bg-primary/10 transition-smooth" />

              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-bounce">
                <feature.icon className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
