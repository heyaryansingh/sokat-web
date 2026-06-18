"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const checks = [
  "Secure: NIST-Aligned Development",
  "Defensible: Measurable Return on Investment",
  "State-of-the-Art: Federal Award-winning AI technology",
  "Proven Federal delivery",
  "Fully transparent and explainable AI"
];

export default function ComplianceSection() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2], [50, 0]);

  return (
    <section ref={containerRef} className="w-full py-32 flex flex-col items-center justify-center relative z-10 px-6 bg-[#07080D] overflow-hidden">
      
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-[#1B6FE8]/5 rounded-full blur-[120px]" />
      </div>

      <motion.div style={{ opacity, y }} className="max-w-4xl w-full relative z-30">
        <div className="mb-14 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#1B6FE8] block" />
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-xs">SoKat Checklist</span>
            <span className="h-px w-8 bg-[#1B6FE8] block" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
            Turn AI Requirements into <br/>
            <span className="text-[#1B6FE8]">Mission-Ready Systems.</span>
          </h2>
          <p className="mt-5 text-white/50 text-lg font-light max-w-2xl mx-auto">
            With SoKat, federal agencies can check off the following requirements for their AI programs:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {checks.map((check, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
              className="flex items-start gap-4 p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#1B6FE8]/20 hover:bg-[#1B6FE8]/[0.03] transition-colors duration-300"
            >
              <div className="flex-shrink-0 mt-0.5">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <motion.circle 
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.4 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    cx="12" cy="12" r="10" stroke="#1B6FE8" strokeWidth="1.5" 
                  />
                  <motion.path 
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.4, ease: "easeOut" }}
                    d="M8 12L11 15L16 9" stroke="#1B6FE8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="text-base font-medium text-white/80">
                {check}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
