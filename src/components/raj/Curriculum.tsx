import { Badge } from "@/components/ui/badge";

const modules = [
  {
    week: "Module 01",
    title: "Design Fundamentals",
    topics: ["Introduction to UX", "Visual Design Principles", "Color Theory", "Typography Basics"]
  },
  {
    week: "Module 02",
    title: "UX Research & Analysis",
    topics: ["User Personas", "Journey Mapping", "Empathy Maps", "Competitive Analysis"]
  },
  {
    week: "Module 03",
    title: "Information Architecture",
    topics: ["Wireframing", "Sitemaps", "User Flows", "Low-Fidelity Prototyping"]
  },
  {
    week: "Module 04",
    title: "High-Fidelity Design",
    topics: ["Auto-layout in Figma", "Components & Variants", "Design Systems", "Prototyping"]
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Course Curriculum</h2>
            <p className="text-muted-foreground text-lg">
              A structured learning path designed by industry experts to cover
              everything you need to succeed as a modern designer.
            </p>
          </div>
          <div className="hidden md:block">
            <Badge variant="outline" className="px-4 py-1 text-sm border-primary/30 text-primary">
              12 Weeks Program
            </Badge>
          </div>
        </div>

        <div className="space-y-4">
          {modules.map((module, index) => (
            <div
              key={index}
              className="group flex flex-col md:flex-row items-start md:items-center p-8 rounded-3xl border border-border/50 hover:border-primary/50 transition-smooth hover:bg-primary/[0.02]"
            >
              <div className="text-sm font-bold text-primary mb-2 md:mb-0 md:w-32">
                {module.week}
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-smooth">
                  {module.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {module.topics.map((topic, tIdx) => (
                    <span key={tIdx} className="text-sm text-muted-foreground after:content-['•'] after:mx-2 last:after:content-['']">
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 md:mt-0 opacity-0 group-hover:opacity-100 transition-smooth">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <span className="text-lg">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
