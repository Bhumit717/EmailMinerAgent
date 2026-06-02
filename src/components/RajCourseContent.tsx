import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const modules = [
  {
    number: "01",
    title: "Introduction to UI & UX",
    content: "Difference between UI and UX, Design Thinking Process, and understanding the role of a designer in the modern tech landscape."
  },
  {
    number: "02",
    title: "UX Research & Analysis",
    content: "User Interviews, Surveys, Creating Personas, User Journeys, and Competitor Analysis."
  },
  {
    number: "03",
    title: "Information Architecture",
    content: "Sitemaps, User flows, Wireframing (Low-fidelity), and content organization."
  },
  {
    number: "04",
    title: "UI Design Principles",
    content: "Typography, Color Psychology, Visual Hierarchy, Grid Systems, and Iconography."
  },
  {
    number: "05",
    title: "Prototyping & Interaction",
    content: "Building high-fidelity prototypes in Figma, adding animations, and micro-interactions."
  },
  {
    number: "06",
    title: "Portfolio & Career Support",
    content: "Building real-world case studies, resume building, interview preparation, and job placement assistance."
  }
];

export const RajCourseContent = () => {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="container px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Course <span className="text-primary">Curriculum</span>
          </h2>
          <p className="text-gray-400">
            A comprehensive 3-month roadmap to becoming a professional UI/UX Designer.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {modules.map((module, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-white/5 bg-[#111] rounded-xl px-6 overflow-hidden">
              <AccordionTrigger className="hover:no-underline py-6">
                <div className="flex items-center gap-6 text-left">
                  <span className="text-2xl font-bold text-primary/40">{module.number}</span>
                  <span className="text-xl font-bold text-white">{module.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 text-lg pb-6 pl-14">
                {module.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
