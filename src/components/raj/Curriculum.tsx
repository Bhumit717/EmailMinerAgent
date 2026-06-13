import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { CheckCircle2, Figma, Layout, Palette, MousePointer2, Smartphone } from "lucide-react";

const modules = [
  {
    title: "Design Fundamentals",
    icon: Palette,
    topics: ["Color Theory", "Typography", "Grid Systems", "Visual Hierarchy"],
    color: "bg-blue-500"
  },
  {
    title: "UX Research",
    icon: MousePointer2,
    topics: ["User Personas", "User Journeys", "Empathy Maps", "Wireframing"],
    color: "bg-purple-500"
  },
  {
    title: "Interface Design",
    icon: Layout,
    topics: ["Interaction Design", "Prototyping", "Design Systems", "Figma Mastery"],
    color: "bg-pink-500"
  },
  {
    title: "Responsive Web",
    icon: Smartphone,
    topics: ["Mobile First Design", "Breakpoints", "Auto Layout", "Component Libraries"],
    color: "bg-orange-500"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 animate-reveal">
          <Badge variant="outline" className="mb-4 border-primary/20 text-primary">Comprehensive Curriculum</Badge>
          <h2 className="text-4xl font-bold mb-6">Master Every Aspect of UI/UX</h2>
          <p className="text-lg text-muted-foreground">
            Our curriculum is designed by professionals to cover everything from the basics of visual design to advanced interactive prototyping.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <Card key={index} className="group hover:border-primary/50 transition-bounce animate-reveal" style={{ animationDelay: `${index * 100}ms` }}>
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${module.color} bg-opacity-10 flex items-center justify-center mb-4 group-hover:scale-110 transition-bounce`}>
                  <module.icon className={`w-6 h-6 ${module.color.replace('bg-', 'text-')}`} />
                </div>
                <CardTitle>{module.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {module.topics.map((topic, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-success" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-primary/5 border border-primary/10 flex flex-col md:flex-row items-center justify-between gap-8 animate-reveal">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-background flex items-center justify-center shadow-soft">
              <Figma className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Hands-on Figma Training</h3>
              <p className="text-muted-foreground text-sm md:text-base">Master the industry's leading design tool from scratch.</p>
            </div>
          </div>
          <Badge className="px-6 py-2 text-md rounded-full bg-primary text-primary-foreground shadow-glow">Includes Advanced Prototyping</Badge>
        </div>
      </div>
    </section>
  );
};
