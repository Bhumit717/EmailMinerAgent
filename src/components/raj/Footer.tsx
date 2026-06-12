export const Footer = () => {
  return (
    <footer className="py-12 border-t border-border/50 bg-background">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-bold text-xl">R</div>
            <span className="text-xl font-bold tracking-tight">Raj Multimedia <span className="text-primary">Education</span></span>
          </div>

          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Courses</a>
            <a href="#" className="hover:text-primary transition-colors">About</a>
            <a href="#" className="hover:text-primary transition-colors">Career</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          </div>

          <div className="text-sm text-muted-foreground">
            © 2024 Raj Multimedia Education. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
