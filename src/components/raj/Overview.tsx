import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Users, Trophy, Lightbulb } from "lucide-react";

const stats = [
  { icon: GraduationCap, label: "Certified Courses", value: "15+" },
  { icon: Users, label: "Students Trained", value: "2000+" },
  { icon: Trophy, label: "Award Winning", value: "10+" },
  { icon: Lightbulb, label: "Industry Projects", value: "50+" },
];

export const Overview = () => {
  return (
    <section className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose Raj Multimedia Education?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              For over a decade, we've been at the forefront of digital arts and design education.
              Our UI/UX Designing program is meticulously crafted to bridge the gap between
              academic learning and industry requirements.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex items-center gap-2 text-primary">
                    <stat.icon className="w-5 h-5" />
                    <span className="text-2xl font-bold">{stat.value}</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6">
            <Card className="bg-background/50 backdrop-blur-sm border-primary/10 shadow-soft transition-smooth hover:shadow-glow">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Industry-Led Mentorship</h3>
                <p className="text-muted-foreground">
                  Learn directly from senior designers working at top tech companies.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-background/50 backdrop-blur-sm border-primary/10 shadow-soft translate-x-4 transition-smooth hover:shadow-glow">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Hands-on Projects</h3>
                <p className="text-muted-foreground">
                  Work on real-world briefs and build a portfolio that recruiters love.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-background/50 backdrop-blur-sm border-primary/10 shadow-soft transition-smooth hover:shadow-glow">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">Career Support</h3>
                <p className="text-muted-foreground">
                  Resume building, portfolio reviews, and mock interviews to get you job-ready.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
