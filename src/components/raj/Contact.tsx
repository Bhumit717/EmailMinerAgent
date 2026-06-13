import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export const Contact = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden" id="contact">
      <div className="container px-4">
        <div className="bg-primary/5 rounded-[2rem] border border-primary/10 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 md:p-16 animate-reveal">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your <span className="text-primary">Journey?</span></h2>
              <p className="text-muted-foreground mb-10 text-lg">
                Have questions about our courses or admissions? Get in touch with us and our counselors will help you find the perfect path for your creative career.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-soft flex items-center justify-center text-primary transition-bounce group-hover:scale-110">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Call Us</p>
                    <p className="text-lg font-bold">+91 98765 43210</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-soft flex items-center justify-center text-primary transition-bounce group-hover:scale-110">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Email Us</p>
                    <p className="text-lg font-bold">admissions@rajmultimedia.edu</p>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-soft flex items-center justify-center text-primary transition-bounce group-hover:scale-110">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Visit Us</p>
                    <p className="text-lg font-bold">Education Hub, MG Road, Pune - 411001</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-16 bg-white border-l border-primary/10 animate-reveal [animation-delay:200ms]">
               <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-sm font-bold ml-1">Full Name</label>
                        <Input placeholder="John Doe" className="h-12 bg-muted/50 border-none focus-visible:ring-primary" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-sm font-bold ml-1">Email Address</label>
                        <Input placeholder="john@example.com" type="email" className="h-12 bg-muted/50 border-none focus-visible:ring-primary" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold ml-1">Interested Course</label>
                     <Input placeholder="UI/UX Design Masterclass" className="h-12 bg-muted/50 border-none focus-visible:ring-primary" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-sm font-bold ml-1">Your Message</label>
                     <Textarea placeholder="I'd like to know more about..." className="min-h-[120px] bg-muted/50 border-none focus-visible:ring-primary resize-none" />
                  </div>
                  <Button size="lg" className="w-full h-14 rounded-xl bg-primary text-lg font-bold shadow-glow hover:scale-[1.01] transition-bounce group">
                    Send Inquiry
                    <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
               </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
