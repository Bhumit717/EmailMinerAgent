import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

const modules = [
  {
    title: "Module 1: Foundations of UX",
    content: "Introduction to User Experience, design thinking process, user research methodologies, and creating user personas.",
    duration: "2 Weeks"
  },
  {
    title: "Module 2: UI Design Principles",
    content: "Color psychology, typography fundamentals, grid systems, and visual hierarchy for modern web and mobile applications.",
    duration: "3 Weeks"
  },
  {
    title: "Module 3: Tools & Wireframing",
    content: "Mastering Figma and Adobe XD. Building low-fidelity wireframes and architectural mapping.",
    duration: "2 Weeks"
  },
  {
    title: "Module 4: Advanced Prototyping",
    content: "Creating high-fidelity interactive prototypes, micro-interactions, and component-based design systems.",
    duration: "3 Weeks"
  },
  {
    title: "Module 5: Portfolio & Real-world Projects",
    content: "Working on live projects, case study preparation, and professional portfolio development for job readiness.",
    duration: "2 Weeks"
  }
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Course Curriculum</h2>
            <p className="text-muted-foreground leading-relaxed">
              A structured journey from fundamentals to professional level design,
              crafted to make you industry-ready in 3 months.
            </p>
          </div>
          <Badge variant="outline" className="px-4 py-2 border-primary/30 text-primary bg-primary/5 rounded-full">
            12 Weeks • 24 Sessions
          </Badge>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {modules.map((module, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-primary/10 rounded-xl px-6 bg-background/50 backdrop-blur-sm overflow-hidden"
              >
                <AccordionTrigger className="hover:no-underline hover:text-primary transition-smooth py-6">
                  <div className="flex items-center gap-4 text-left">
                    <span className="text-sm font-mono text-primary/50">0{index + 1}</span>
                    <span className="font-semibold">{module.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6 pl-10">
                  <div className="flex flex-col gap-4">
                    <p>{module.content}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium px-2 py-1 bg-muted rounded-md text-foreground">
                        {module.duration}
                      </span>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
