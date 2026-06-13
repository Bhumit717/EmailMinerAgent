import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award, Users, BookOpen } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Expert Mentors",
    description: "Learn from industry professionals with years of experience in top design studios."
  },
  {
    icon: Award,
    title: "Certified Excellence",
    description: "Get industry-recognized certifications that validate your skills globally."
  },
  {
    icon: Users,
    title: "Live Projects",
    description: "Work on real-world client projects to build a professional-grade portfolio."
  },
  {
    icon: BookOpen,
    title: "Updated Curriculum",
    description: "Our syllabus is constantly updated to include the latest design tools and trends."
  }
];

export const Overview = () => {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="container px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Empowering the Next Generation of <span className="text-primary">Digital Creators</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Raj Multimedia Education is more than just an institute; it's a creative hub where innovation meets technique. We focus on practical learning, ensuring every student masters the nuances of UI/UX design.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-reveal [animation-delay:200ms]">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-card border bg-card p-2">
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary/5 to-primary/20 flex items-center justify-center relative overflow-hidden group">
                 <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 <GraduationCap className="w-32 h-32 text-primary/40 animate-float" />

                 {/* Decorative elements */}
                 <div className="absolute top-8 left-8 p-4 bg-background/80 backdrop-blur-sm rounded-2xl border shadow-soft animate-float [animation-delay:500ms]">
                    <div className="w-8 h-8 rounded-full bg-success/20 mb-2" />
                    <div className="h-2 w-16 bg-muted rounded-full mb-1" />
                    <div className="h-2 w-10 bg-muted rounded-full" />
                 </div>

                 <div className="absolute bottom-12 right-8 p-4 bg-background/80 backdrop-blur-sm rounded-2xl border shadow-soft animate-float [animation-delay:1000ms]">
                    <div className="flex gap-2 mb-2">
                      <div className="w-3 h-3 rounded-full bg-primary" />
                      <div className="w-3 h-3 rounded-full bg-primary/30" />
                      <div className="w-3 h-3 rounded-full bg-primary/30" />
                    </div>
                    <div className="h-2 w-20 bg-muted rounded-full" />
                 </div>
              </div>
            </div>
            {/* Background glow */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};
