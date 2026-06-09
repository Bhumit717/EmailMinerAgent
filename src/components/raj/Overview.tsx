import { Card, CardContent } from "@/components/ui/card";
import { Layout, Layers, CheckCircle2 } from "lucide-react";

export const Overview = () => {
  return (
    <section className="py-24 bg-muted/30 relative">
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Course Overview</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our UI/UX Designing course is tailored for aspiring designers seeking to enhance their skills in creating intuitive and engaging digital experiences.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <Card className="border-none bg-background/50 backdrop-blur shadow-sm transition-smooth hover:shadow-md">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Layout className="text-primary w-6 h-6" />
                  </div>
                  <h3 className="font-bold mb-2">Duration</h3>
                  <p className="text-sm text-muted-foreground">3 Months Comprehensive Program</p>
                </CardContent>
              </Card>

              <Card className="border-none bg-background/50 backdrop-blur shadow-sm transition-smooth hover:shadow-md">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Layers className="text-accent w-6 h-6" />
                  </div>
                  <h3 className="font-bold mb-2">Daily Time</h3>
                  <p className="text-sm text-muted-foreground">2 Hours Intensive Learning</p>
                </CardContent>
              </Card>
            </div>

            <div className="mt-10 space-y-4">
              {[
                "Design Thinking Process",
                "User Personas & Affinity Mapping",
                "Interaction Design Principles",
                "Android & iOS Interface Design"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-success w-5 h-5" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-primary/20 rounded-3xl blur-2xl opacity-20" />
            <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border">
              <img
                src="https://images.unsplash.com/photo-1541462608141-ad4d01947f9d?q=80&w=2070&auto=format&fit=crop"
                alt="Design Student working"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
