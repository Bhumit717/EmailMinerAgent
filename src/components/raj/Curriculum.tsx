import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

const modules = [
  {
    title: "Foundations of UX",
    items: ["Design Thinking", "User Research", "Information Architecture", "Wireframing"],
  },
  {
    title: "Visual Design (UI)",
    items: ["Color Theory", "Typography", "Grid Systems", "Responsive Design"],
  },
  {
    title: "Prototyping & Tools",
    items: ["Figma Mastery", "Interactive Prototypes", "Micro-interactions", "Design Systems"],
  },
  {
    title: "Real-world Project",
    items: ["Client Briefing", "Usability Testing", "Final Pitch", "Portfolio Prep"],
  },
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Course Curriculum</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive path from beginner to professional UI/UX designer.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {modules.map((module, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-primary/10 bg-gradient-to-b from-primary/5 to-transparent transition-smooth hover:border-primary/30"
            >
              <Badge variant="outline" className="mb-4 text-primary border-primary/20">
                Module {index + 1}
              </Badge>
              <h3 className="text-xl font-bold mb-6">{module.title}</h3>
              <ul className="space-y-4">
                {module.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
