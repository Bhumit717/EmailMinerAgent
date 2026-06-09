import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";

export const Contact = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto bg-card border rounded-3xl overflow-hidden shadow-xl">
          <div className="grid lg:grid-cols-2">
            <div className="p-12 lg:p-16 bg-primary text-white">
              <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
              <p className="text-white/80 mb-10">
                Ready to start your design career? Fill out the form and our career counselor will get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Phone</p>
                    <p className="font-bold">+91 8758748787</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Email</p>
                    <p className="font-bold">rajmultimedia150@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Main Branch</p>
                    <p className="font-bold">150 ft Ring Road, Umiya Chowk, Rajkot</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <Button variant="outline" size="icon" className="rounded-full bg-white/10 border-white/20 hover:bg-white/20 text-white">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full bg-white/10 border-white/20 hover:bg-white/20 text-white">
                  <Facebook className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-12 lg:p-16">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Full Name</label>
                  <input className="w-full px-4 py-3 rounded-xl border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth" placeholder="John Doe" />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <input className="w-full px-4 py-3 rounded-xl border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <input className="w-full px-4 py-3 rounded-xl border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth" placeholder="+91 00000 00000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Message (Optional)</label>
                  <textarea className="w-full px-4 py-3 rounded-xl border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth min-h-[120px]" placeholder="How can we help you?" />
                </div>
                <Button className="w-full h-14 rounded-xl text-lg font-bold shadow-glow">
                  Send Inquiry
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
