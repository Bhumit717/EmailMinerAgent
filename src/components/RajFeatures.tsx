import { Card, CardContent } from "@/components/ui/card";
import { Laptop, Layout, Users, Zap, Award, BookOpen } from "lucide-react";

const features = [
  {
    icon: <Layout className="h-10 w-10 text-primary" />,
    title: "Interface Design",
    description: "Learn to create beautiful, responsive interfaces using industry-standard tools like Figma and Adobe XD."
  },
  {
    icon: <Zap className="h-10 w-10 text-yellow-500" />,
    title: "Interaction Design",
    description: "Master the art of creating seamless transitions and engaging interactions that users love."
  },
  {
    icon: <Laptop className="h-10 w-10 text-blue-500" />,
    title: "Prototyping",
    description: "Build interactive prototypes to test your ideas and present your vision to stakeholders."
  },
  {
    icon: <Users className="h-10 w-10 text-purple-500" />,
    title: "User Research",
    description: "Understand user behavior through research, personas, and empathy mapping."
  },
  {
    icon: <BookOpen className="h-10 w-10 text-green-500" />,
    title: "Case Studies",
    description: "Build a professional portfolio with real-world case studies and live projects."
  },
  {
    icon: <Award className="h-10 w-10 text-red-500" />,
    title: "Certification",
    description: "Get a government-recognized NSDC/Skill India certification upon completion."
  }
];

export const RajFeatures = () => {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose Our <span className="text-primary">UI/UX Course?</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We provide comprehensive training that covers every aspect of the design process, from research to final hand-off.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-[#111] border-white/5 hover:border-primary/50 transition-all duration-300 group">
              <CardContent className="p-8">
                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
