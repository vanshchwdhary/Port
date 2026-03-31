"use client";

import { motion } from "framer-motion";

export function EducationSection() {
  return (
    <section className="relative w-full min-h-screen grid grid-cols-1 md:grid-cols-2 z-10 border-t border-white/5">
      
      {/* Background Animated Grid Wireframe */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage: "linear-gradient(rgba(255, 255, 255, 1) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          backgroundPosition: "center center"
        }}
      />
      <motion.div 
        animate={{ y: ["0%", "100%"] }} 
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/10 to-transparent pointer-events-none z-0"
      />

      {/* Left Panel */}
      <motion.div 
        initial={{ x: "-100%" }}
        whileInView={{ x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 p-12 md:p-24 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/5 bg-black/40 backdrop-blur-md"
      >
        <span className="text-accent font-mono uppercase tracking-widest text-sm mb-6 block">University</span>
        <h3 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-4">
          Chandigarh University
        </h3>
        <p className="text-xl text-neutral-400 mb-8">Bachelor of Engineering — Computer Science</p>
        <div className="inline-flex flex-col items-start px-6 py-4 rounded-xl border border-accent/20 bg-accent/5 max-w-max">
          <span className="text-xs text-neutral-500 uppercase font-mono tracking-widest">Current CGPA</span>
          <span className="text-4xl font-mono text-white text-glow">8.0</span>
        </div>
      </motion.div>

      {/* Right Panel */}
      <motion.div 
        initial={{ x: "100%" }}
        whileInView={{ x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 p-12 md:p-24 flex flex-col justify-center bg-zinc-950/40 backdrop-blur-md"
      >
        <span className="text-cyan-500 font-mono uppercase tracking-widest text-sm mb-6 block">High School</span>
        <h3 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-4">
          Birla School Pilani
        </h3>
        
        <div className="flex flex-col gap-6 mt-6">
          <div className="flex flex-col">
            <span className="text-lg text-neutral-400">CBSE Class 12</span>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-mono text-white">89</span>
              <span className="text-xl text-cyan-500 font-bold">%</span>
            </div>
          </div>
          
          <div className="w-24 h-px bg-white/10" />
          
          <div className="flex flex-col">
            <span className="text-lg text-neutral-400">CBSE Class 10</span>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-mono text-white">88</span>
              <span className="text-xl text-cyan-500 font-bold">%</span>
            </div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}
