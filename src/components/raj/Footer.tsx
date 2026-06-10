import { Separator } from "@/components/ui/separator";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-background border-t border-primary/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-primary tracking-tighter">RAJ MULTIMEDIA EDUCATION</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              Empowering the next generation of digital creators with industry-focused
              training and mentorship in Rajkot, Gujarat.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'LinkedIn', 'Twitter'].map((social) => (
                <a key={social} href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-smooth">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Courses</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Student Gallery</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Programs</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-smooth">UI / UX Design</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Graphics Design</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Web Development</a></li>
              <li><a href="#" className="hover:text-primary transition-smooth">Video Editing</a></li>
            </ul>
          </div>
        </div>

        <Separator className="bg-primary/10 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Raj Multimedia Education. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-smooth">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-smooth">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
