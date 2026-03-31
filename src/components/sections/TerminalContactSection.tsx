"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { motion } from "framer-motion";
import React from "react";

export function TerminalContactSection() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ type: "cmd" | "out", text: string | React.ReactNode }[]>([
    { type: "out", text: "Welcome to VanshOS v1.0.0" },
    { type: "out", text: "Type 'help' to see available commands." }
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const newHistory = [...history, { type: "cmd" as const, text: cmd }];
    
    switch(trimmed) {
      case "help":
        newHistory.push({ type: "out", text: "Available commands: help, projects, skills, resume, contact, clear" });
        break;
      case "projects":
        newHistory.push({ type: "out", text: "Redirecting internally to case studies..." });
        break;
      case "skills":
        newHistory.push({ type: "out", text: "Loading spatial skillset..." });
        break;
      case "resume":
        newHistory.push({ type: "out", text: "Opening resume.pdf..." });
        break;
      case "contact":
        newHistory.push({ 
          type: "out", 
          text: (
            <div className="flex flex-col gap-1 mt-2 mb-2 text-glow">
              <a href="mailto:vansh@example.com" className="hover:text-accent transition-colors">&gt;&gt; Email:   vansh@example.com</a>
              <a href="https://linkedin.com/in/vansh" className="hover:text-accent transition-colors" target="_blank">&gt;&gt; LinkedIn: /in/vansh</a>
              <a href="https://github.com/vansh" className="hover:text-accent transition-colors" target="_blank">&gt;&gt; GitHub:   /vansh</a>
            </div>
          ) 
        });
        break;
      case "clear":
        setHistory([]);
        setInput("");
        return;
      case "":
        break;
      default:
        newHistory.push({ type: "out", text: `Command not found: ${trimmed}. Type 'help' for a list of commands.` });
    }
    
    setHistory(newHistory);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(input);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  return (
    <section className="relative w-full h-screen flex items-center justify-center p-6 md:p-24 z-10 font-mono">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-3xl h-[60vh] glass-panel border border-white/10 rounded-xl bg-black/60 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Terminal Header */}
        <div className="w-full h-10 bg-white/5 border-b border-white/10 flex items-center px-4 gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
          <span className="text-xs text-neutral-500 ml-2">vansh@portfolio:~</span>
        </div>

        {/* Terminal Body */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-2 relative">
          
          <div className="pointer-events-none absolute inset-0 opacity-[0.015] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

          {history.map((entry, i) => (
            <div key={i} className={`flex gap-3 text-sm md:text-base ${entry.type === "cmd" ? "text-accent" : "text-neutral-300"}`}>
              {entry.type === "cmd" && <span className="text-white select-none">vansh@portfolio:~$</span>}
              <span>{entry.text}</span>
            </div>
          ))}
          
          <div className="flex gap-3 text-sm md:text-base mt-2">
            <span className="text-white select-none">vansh@portfolio:~$</span>
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-accent caret-white placeholder:text-neutral-700"
              placeholder="Type 'contact'..."
              autoFocus
            />
          </div>
          
          <div ref={bottomRef} />
        </div>
      </motion.div>
    </section>
  );
}
