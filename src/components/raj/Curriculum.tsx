import { Card, CardContent } from "@/components/ui/card";
import { Palette, MousePointer2, Layout, Users } from "lucide-react";

const courses = [
  {
    title: "Visual Design",
    description: "Master color theory, typography, and visual hierarchy for stunning interfaces.",
    icon: Palette,
    color: "from-purple-500 to-indigo-500",
  },
  {
    title: "Interaction Design",
    description: "Learn to create intuitive user flows and micro-interactions that delight.",
    icon: MousePointer2,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Information Architecture",
    description: "Structure complex data into clear, navigable systems and sitemaps.",
    icon: Layout,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "User Research",
    description: "Understand user behavior through testing, personas, and empathy mapping.",
    icon: Users,
    color: "from-orange-500 to-rose-500",
  },
];

export const Curriculum = () => {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900">Industry-Leading Curriculum</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Everything you need to go from beginner to professional UI/UX designer in one comprehensive program.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="border-none shadow-soft hover:shadow-glow transition-bounce group cursor-default">
              <CardContent className="p-8">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <course.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-slate-900">{course.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {course.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
