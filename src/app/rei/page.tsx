"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function ReiComingSoon() {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      
      {/* Soft Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Left Return Link */}
      <Link
        href="/"
        className="absolute top-8 left-8 md:top-12 md:left-12 z-20 flex items-center gap-2 text-zinc-500 hover:text-primary font-medium text-sm transition-colors duration-300 group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-300" />
        Return to Portfolio
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-lg relative z-10 flex flex-col items-center text-center"
      >
        {/* Glowing Orb (AI Core) */}
        <motion.div 
          animate={{ 
            boxShadow: [
              "0 0 20px rgba(100,255,218,0.2)",
              "0 0 60px rgba(100,255,218,0.6)",
              "0 0 20px rgba(100,255,218,0.2)"
            ]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary/80 to-blue-400/80 blur-[2px] mb-12 relative flex items-center justify-center"
        >
          {/* Inner core */}
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm" />
        </motion.div>

        {/* Text Content */}
        <h1 className="text-4xl md:text-5xl font-light text-zinc-100 tracking-tight mb-4">
          Rei
        </h1>
        
        <p className="text-zinc-400 text-sm md:text-base max-w-sm leading-relaxed mb-10">
          Personal AI assistant interface currently undergoing neural calibration. Expected deployment shortly.
        </p>

        {/* Status Pill */}
        <div className="px-6 py-2.5 rounded-full border border-zinc-800 bg-zinc-900/50 backdrop-blur-md flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest">
            Awaiting Initialization
          </span>
        </div>
      </motion.div>

      {/* Bottom subtle text */}
      <div className="absolute bottom-8 text-zinc-600 text-[10px] uppercase tracking-widest font-mono">
        v 0.1.0-alpha
      </div>
    </div>
  );
}
