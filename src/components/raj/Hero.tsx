import React, { useEffect, useRef } from 'react';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top, width, height } = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - left) / width;
      const y = (e.clientY - top) / height;
      containerRef.current.style.setProperty('--mouse-x', `${x * 100}%`);
      containerRef.current.style.setProperty('--mouse-y', `${y * 100}%`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-slate-950 px-4 py-20 text-white"
      style={{
        '--mouse-x': '50%',
        '--mouse-y': '50%',
      } as React.CSSProperties}
    >
      {/* Cinematic Background Effects */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--mouse-x)_var(--mouse-y),hsl(var(--primary))_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
        <div className="absolute top-0 left-0 w-full h-[2px] bg-primary/50 animate-scan shadow-[0_0_20px_hsl(var(--primary)/0.8)]" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto animate-reveal">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-primary/20 border border-primary/30 text-primary-glow text-sm font-medium tracking-wide animate-float shadow-[0_0_15px_rgba(var(--primary),0.2)] text-glow">
          Next Generation UI/UX Learning
        </div>

        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 bg-gradient-to-b from-white via-white to-white/50 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] leading-[1.1]">
          Raj Multimedia <br /> Education
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
          Master the art of high-performance UI/UX design with our industry-leading curriculum and cinematic learning experience.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-lg shadow-glow hover:scale-105 transition-bounce active:scale-95">
            Start Learning Now
          </button>
          <button className="px-8 py-4 rounded-xl bg-secondary text-secondary-foreground font-semibold text-lg border border-border hover:bg-accent transition-smooth">
            View Curriculum
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground flex justify-center p-1">
          <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-scroll" />
        </div>
      </div>
    </section>
  );
};
