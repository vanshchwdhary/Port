"use client";

import { motion } from "framer-motion";

export function OutroSection() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center bg-black z-20">
      
      {/* We use z-20 and solid black bg to naturally occlude the global particles beneath */}
      
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        viewport={{ once: true, margin: "-100px" }}
        className="text-center"
      >
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight text-glow">
          Let’s build something <br className="md:hidden" />
          <span className="text-accent italic font-medium">meaningful</span> together.
        </h2>
        
        <div className="mt-12">
          <button className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-neutral-200 transition-colors">
            Get in touch
          </button>
        </div>
      </motion.div>

      <div className="absolute bottom-8 text-neutral-600 font-mono text-xs uppercase tracking-widest">
        © {new Date().getFullYear()} Vansh Phalswal. All rights reserved.
      </div>
    </section>
  );
}
