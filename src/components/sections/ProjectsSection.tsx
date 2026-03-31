"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const projects = [
  {
    title: "Plant Disease Detector",
    description: "Deep learning CNN model that classifies plant diseases from leaf imagery using preprocessing pipelines and augmentation techniques to improve generalization.",
    stack: ["TensorFlow", "Keras", "Python"],
    demo: "#",
    github: "#"
  },
  {
    title: "Financial Assistant",
    description: "Real-time stock visualization system generating charts and predicting trend signals using parameterized analytics logic such as stop-loss thresholds.",
    stack: ["Recharts", "Pandas", "Polars"],
    demo: "#",
    github: "#"
  },
  {
    title: "Face Recognition Attendance",
    description: "Automated attendance tracking pipeline using facial recognition with CSV timestamp logging for efficiency improvement.",
    stack: ["OpenCV", "Python", "CSV parsing"],
    demo: "#",
    github: "#"
  }
];

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    // We animate the wrapper's translation X equal to it's own scrolling width minus window width
    if (!containerRef.current || !wrapperRef.current) return;
    
    // Ensure accurate sizing before calculating scroll animation
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        end: () => "+=" + wrapperRef.current?.offsetWidth,
      }
    });

    tl.to(wrapperRef.current, {
      x: () => -(wrapperRef.current!.scrollWidth - window.innerWidth) + "px",
      ease: "none",
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-transparent overflow-hidden z-10">
      
      {/* Background Section Title */}
      <div className="absolute top-1/4 -translate-y-1/2 left-12 pointer-events-none mix-blend-overlay">
        <h2 className="text-[10vw] font-heading font-bold text-white/5 whitespace-nowrap">
          CASE STUDIES
        </h2>
      </div>

      <div 
        ref={wrapperRef} 
        className="flex h-full w-[300vw] items-center px-12 md:px-32 relative"
      >
        {projects.map((proj, idx) => (
          <div 
            key={idx} 
            className="w-screen flex-shrink-0 flex items-center justify-start pr-12 md:pr-32"
          >
            <div className="relative glass-panel p-8 md:p-14 rounded-3xl w-full max-w-4xl border border-white/5 bg-black/40 backdrop-blur-2xl overflow-hidden group">
              {/* Subtle background glow for the card */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-accent-glow to-transparent" />
              
              <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
                {/* Visual Placeholder for Project Image / Scene */}
                <div className="w-full md:w-1/2 h-64 md:h-96 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 border border-white/5 relative overflow-hidden flex flex-col justify-end p-6">
                  <div className="w-full h-1/2 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 left-0" />
                  <div className="relative z-10 text-glow text-accent/80 font-mono text-xs uppercase tracking-[0.2em]">0{idx + 1}</div>
                </div>

                {/* Content */}
                <div className="w-full md:w-1/2 flex flex-col gap-6">
                  <h3 className="text-4xl md:text-5xl font-heading font-bold text-white transition-transform duration-500 group-hover:translate-x-2">
                    {proj.title}
                  </h3>
                  
                  <p className="text-neutral-400 text-lg leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {proj.stack.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-neutral-300 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 mt-6">
                    <button className="px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:scale-105 transition-transform">
                      Live Demo
                    </button>
                    <button className="px-6 py-3 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/5 transition-colors">
                      GitHub
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
