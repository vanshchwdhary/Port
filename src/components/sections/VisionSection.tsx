"use client";

import { motion } from "framer-motion";

export function VisionSection() {
  const statement = "I design scalable software systems that combine machine learning, analytics, and intelligent automation.";
  const words = statement.split(" ");

  return (
    <section className="relative w-full h-[150vh] flex items-center justify-center z-10">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center px-6 md:px-24">
        
        <motion.div 
          className="max-w-6xl text-center"
        >
          {words.map((word, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0.1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ root: undefined, margin: "-40% 0px -40% 0px" }}
              transition={{ duration: 0.4 }}
              className={`inline-block mr-[2vw] text-[6vw] leading-[1.2] font-heading font-bold ${
                ["machine", "learning,", "analytics,", "intelligent", "automation."].includes(word)
                  ? "text-white text-glow"
                  : "text-neutral-500"
              }`}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
