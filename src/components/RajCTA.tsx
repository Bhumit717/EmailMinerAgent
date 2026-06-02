import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export const RajCTA = () => {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      <div className="container relative z-10 px-4 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
          Ready to Start Your <br /> Design Journey?
        </h2>
        <p className="text-white/80 text-xl mb-10 max-w-2xl mx-auto">
          Book a free demo session today and take the first step towards a rewarding career in UI/UX Design.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-lg px-10 rounded-full font-bold">
            Book Free Demo
          </Button>
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-10 rounded-full font-bold">
            Contact Us <Send className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};
