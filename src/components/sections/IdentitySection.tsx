"use client";

import { motion, Variants } from "framer-motion";
import { useEffect, useState } from "react";

export function IdentitySection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const textVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(10px)" },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.15,
        duration: 0.8,
        ease: "easeOut",
      },
    }),
  };

  const words = [
    "Building", "intelligent", "systems", 
    "through", "software,", "machine", "learning,", 
    "and", "data-driven", "thinking."
  ];

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center px-6 py-24 m-auto max-w-6xl overflow-hidden z-10">
      
      {/* Dynamic background lighting reactive to mouse */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30 transition-transform duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(139, 92, 246, 0.15), transparent 50%),
                       radial-gradient(circle at ${(1 - mousePosition.x) * 100}% ${(1 - mousePosition.y) * 100}%, rgba(14, 165, 233, 0.15), transparent 40%)`
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 w-full max-w-4xl"
      >
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-x-6 md:gap-y-4 text-center">
          {words.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={textVariants}
              className={`text-4xl md:text-6xl lg:text-7xl font-sans tracking-tight ${
                word.includes("intelligent") || word.includes("machine") || word.includes("data-driven")
                  ? "text-white font-medium text-glow"
                  : "text-neutral-500 font-light"
              }`}
            >
              {word}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
