"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";

export default function BannerSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section ref={containerRef} className="w-full py-28 bg-black relative overflow-hidden border-y border-white/5">
      {/* Background accent */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#1B6FE8]/5 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left: CDAO visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative h-[350px] rounded-2xl overflow-hidden border border-white/5 bg-gradient-to-br from-[#1B6FE8]/20 to-[#07080D]"
          >
            <img 
              src="/images/contracts/cdao.png" 
              alt="Department of Defense CDAO" 
              className="w-full h-full object-contain p-12 opacity-80 mix-blend-screen"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <div className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
                AI Talent 2.0
              </div>
              <p className="text-[#1B6FE8] font-mono text-sm uppercase tracking-widest mt-2">Basic Ordering Agreement (BOA)</p>
            </div>
          </motion.div>

          {/* Right: Press release content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 rounded-full bg-[#1B6FE8]/10 border border-[#1B6FE8]/30 text-[#1B6FE8] font-mono text-xs uppercase tracking-widest">Press Release</span>
              <span className="text-[#444] font-mono text-xs">April 2024</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight mb-6 leading-tight">
              SoKat awarded a prime spot on the DoD CDAO's AI Talent 2.0 BOA
            </h2>
            
            <p className="text-[#888] text-lg leading-relaxed mb-8">
              SoKat is proud to announce its selection for the Department of Defense's (DoD) AI Talent 2.0 Basic Ordering Agreement (BOA) to provide the future of DoD AI Workforce and fast-track their AI capabilities.
            </p>

            <a href="/news/dod-cdao-award" className="inline-flex items-center gap-2 text-[#1B6FE8] font-mono text-sm uppercase tracking-widest hover:text-white transition-colors">
              Read the full press release
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
