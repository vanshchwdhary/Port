"use client";

import { motion, Variants } from "framer-motion";

export function HeroSection() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="relative w-full h-screen flex flex-col justify-center px-8 md:px-24 z-10 mx-auto max-w-7xl">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6"
      >
        <motion.p variants={itemVariants} className="text-accent text-sm md:text-base font-mono uppercase tracking-widest">
          Portfolio [B.E. CSE 2027]
        </motion.p>
        
        <motion.h1 
          variants={itemVariants} 
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-foreground text-glow leading-tight"
        >
          VANSH <br />
          PHALSWAL
        </motion.h1>

        <motion.div variants={itemVariants} className="flex flex-col gap-2 mt-4 text-neutral-400 font-sans text-lg md:text-2xl">
          <p>
            <span className="text-white">Software</span> Developer
          </p>
          <p>
            <span className="text-white">Machine Learning</span> Explorer
          </p>
          <p>
            <span className="text-white">Data Analytics</span> Enthusiast
          </p>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-8 md:left-24 flex items-center gap-3 font-mono text-xs text-neutral-500 uppercase tracking-widest"
      >
        <div className="w-px h-12 bg-gradient-to-b from-accent to-transparent block mb-4" />
        <span style={{ writingMode: 'vertical-rl' }}>Scroll to explore</span>
      </motion.div>
    </section>
  );
}
