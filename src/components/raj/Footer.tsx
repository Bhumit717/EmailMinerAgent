import { Figma, Github, Twitter, Linkedin, Instagram } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">R</div>
              <span className="text-xl font-bold tracking-tight">Raj Multimedia Education</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Designing the future, one student at a time. The premier institute for UI/UX excellence.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-smooth">
                  <Instagram className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-smooth">
                  <Twitter className="w-5 h-5" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-white transition-smooth">
                  <Linkedin className="w-5 h-5" />
               </a>
            </div>
            <div className="text-sm text-muted-foreground">
               © {new Date().getFullYear()} Raj Multimedia Education. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
