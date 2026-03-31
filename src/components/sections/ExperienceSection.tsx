"use client";

import { motion } from "framer-motion";

const bullets = [
  "Vulnerability assessment of internal applications",
  "Penetration testing exposure",
  "Wireshark usage",
  "Nmap scanning workflows",
  "Burp Suite testing pipelines",
  "OWASP Top 10 familiarity",
];

export function ExperienceSection() {
  return (
    <section className="relative w-full min-h-screen py-32 px-6 flex items-center justify-center z-10 overflow-hidden">
      <div className="max-w-4xl w-full flex flex-col md:flex-row gap-16 relative z-10">
        
        {/* Left - Sticky Header */}
        <div className="w-full md:w-1/3 flex flex-col items-start md:sticky md:top-1/3 self-start">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-100px" }}
            className="text-[4rem] font-heading font-bold text-white leading-none tracking-tight"
          >
            EXPER<br/>IENCE
          </motion.h2>
          <div className="w-12 h-1 bg-accent mt-6" />
        </div>

        {/* Right - Timeline */}
        <div className="w-full md:w-2/3 relative border-l border-white/10 pl-8 md:pl-12 py-4">
          
          <div className="relative">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute left-[-32px] md:left-[-48px] top-0 w-px bg-gradient-to-b from-accent to-transparent"
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="mb-8"
            >
              <h3 className="text-2xl font-bold text-white">Cyber Security Intern</h3>
              <p className="text-accent font-mono mt-1 mb-4 text-sm tracking-wide">VPro Tech | May 2025 – June 2025</p>
              
              <ul className="flex flex-col gap-4 mt-6">
                {bullets.map((bullet, idx) => (
                  <motion.li 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                    className="flex items-start gap-4 text-neutral-300"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent text-glow shrink-0" />
                    <span className="text-lg leading-relaxed">{bullet}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
