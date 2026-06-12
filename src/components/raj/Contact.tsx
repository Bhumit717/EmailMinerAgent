import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Contact = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -mb-48 -mr-48" />

      <div className="container px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Start Your Journey?</h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-lg">
              Have questions about the program or want to visit our campus?
              Get in touch with our admissions team.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Campus Location</h4>
                  <p className="text-muted-foreground">Digital Square, Multimedia Street, Suite 404</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h4 className="font-bold mb-1">Email Us</h4>
                  <p className="text-muted-foreground">admissions@rajmultimedia.edu</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/50 p-8 md:p-12 rounded-[2.5rem] border border-border/50 relative">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold ml-1">Full Name</label>
                  <Input placeholder="John Doe" className="bg-background border-none h-12 px-4 focus-visible:ring-primary/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold ml-1">Email Address</label>
                  <Input placeholder="john@example.com" className="bg-background border-none h-12 px-4 focus-visible:ring-primary/50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold ml-1">Message</label>
                <Textarea placeholder="How can we help you?" className="bg-background border-none min-h-[120px] px-4 py-4 focus-visible:ring-primary/50" />
              </div>
              <Button className="w-full h-14 rounded-2xl text-lg font-bold shadow-glow transition-bounce">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
