"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const skillClusters = [
  {
    category: "Programming",
    skills: ["C", "C++", "Java", "Python", "SQL"],
    position: "-translate-y-12 -translate-x-1/4 md:-translate-x-1/2",
  },
  {
    category: "Web",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    position: "translate-y-1/2 translate-x-1/4 md:translate-x-1/3",
  },
  {
    category: "Machine Learning",
    skills: ["TensorFlow", "Keras", "Deep Learning", "Data Augmentation"],
    position: "-translate-y-3/4 translate-x-1/4 md:translate-x-1/2",
  },
  {
    category: "Data Tools",
    skills: ["Pandas", "NumPy", "CSV Parsing", "Polars", "Apache"],
    position: "translate-y-3/4 -translate-x-1/4 md:-translate-x-1/3",
  },
  {
    category: "Databases & Tools",
    skills: ["MySQL", "PostgreSQL", "MariaDB", "Git", "VS Code", "XAMPP", "Google Colab"],
    position: "translate-y-0 translate-x-0",
  },
];

export function SkillsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Motion setup for parallax
  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-[150vh] flex items-center justify-center overflow-hidden z-10 py-32"
    >
      <div className="sticky top-0 h-screen w-full flex items-center justify-center max-w-7xl mx-auto px-6">
        
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
          <h2 className="text-[15vw] font-heading font-bold text-white whitespace-nowrap">
            SKILLSET
          </h2>
        </div>

        <div className="relative w-full h-full max-w-5xl flex items-center justify-center">
          {skillClusters.map((cluster, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, margin: "-100px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              whileHover={{ scale: 1.05, zIndex: 50 }}
              className={`absolute flex flex-col gap-3 p-6 glass-panel rounded-2xl cursor-default transition-transform duration-500 ease-out hover:border-accent hover:shadow-[0_0_30px_rgba(139,92,246,0.3)] ${cluster.position}`}
            >
              <h3 className="text-sm font-mono text-accent uppercase tracking-wider mb-2">
                {cluster.category}
              </h3>
              <div className="flex flex-wrap gap-2 max-w-[280px]">
                {cluster.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-neutral-300 hover:text-white hover:bg-accent/20 hover:border-accent/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
