import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-20 border-t bg-muted/20">
      <div className="container px-4 mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 font-bold text-2xl mb-6">
              <span className="text-primary">RAJ</span> MULTIMEDIA
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Empowering individuals with the skills and knowledge needed to thrive in the digital era. Your gateway to tech opportunities.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Our Courses</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-primary transition-smooth cursor-pointer">Full Stack Development</li>
              <li className="hover:text-primary transition-smooth cursor-pointer">Graphic Designing</li>
              <li className="hover:text-primary transition-smooth cursor-pointer text-primary font-medium">UI/UX Designing</li>
              <li className="hover:text-primary transition-smooth cursor-pointer">Video Editing</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Our Branches</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li>150 ft Ring Road, Rajkot</li>
              <li>University Road, Rajkot</li>
              <li>Mavdi, Rajkot</li>
              <li>Motibag, Junagadh</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">Subscribe for latest course updates and design tips.</p>
            <div className="flex gap-2">
              <input className="flex-1 px-4 py-2 rounded-lg border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50" placeholder="Email" />
              <Button size="icon">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Raj Multimedia Education. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-primary cursor-pointer transition-smooth">Privacy Policy</span>
            <span className="hover:text-primary cursor-pointer transition-smooth">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
