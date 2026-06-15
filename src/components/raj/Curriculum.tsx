import { Card } from "@/components/ui/card";
import { Palette, MousePointer2, Smartphone, Zap } from "lucide-react";

const courses = [
  {
    title: "UI Design",
    description: "Master color theory, typography, and visual hierarchy to create stunning interfaces.",
    icon: Palette,
    color: "from-purple-500 to-indigo-500"
  },
  {
    title: "UX Research",
    description: "Deep dive into user behavior, wireframing, and usability testing.",
    icon: MousePointer2,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Mobile First",
    description: "Designing for the palm of your hand. Responsive and adaptive strategies.",
    icon: Smartphone,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Prototyping",
    description: "Bring your designs to life with high-fidelity interactive prototypes.",
    icon: Zap,
    color: "from-orange-500 to-red-500"
  }
];

const Curriculum = () => {
  return (
    <section className="py-24 bg-[#0A0A0B] relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Our Elite <span className="text-primary">Curriculum</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive path designed to take you from a creative enthusiast to a professional UI/UX designer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <Card
              key={index}
              className="bg-white/5 border-white/10 p-8 hover:bg-white/10 transition-all duration-500 group relative overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <course.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{course.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {course.description}
                </p>
              </div>

              {/* Hover Line Animation */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-primary group-hover:w-full transition-all duration-700" />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Curriculum;
