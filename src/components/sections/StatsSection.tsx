"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import CountUp from "react-countup";

const impacts = [
  {
    number: "750,000",
    headline: "Organizations Monitored",
    description: "for fraud, waste, and abuse in federal grant programs — reducing review time from weeks to minutes for HHS GrantSolutions."
  },
  {
    number: "$249M",
    headline: "CDAO AI Testing & Evaluation BPA",
    description: "Accelerating the deployment of safe, robust AI capabilities across the Department of Defense."
  },
  {
    number: "1 of 30",
    headline: "Selected from 1,300+ Applicants",
    description: "for VA Mission Daybreak to build predictive models addressing Veteran suicide — one of the most critical missions in America."
  }
];

export default function StatsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="w-full py-32 bg-[#07080D] relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1B6FE8]/5 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-[100rem] mx-auto px-6 md:px-20 relative z-10">
        <div className="flex items-center gap-4 mb-16">
          <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
          <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Mission Impact</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Item 1 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col group relative pl-8 border-l border-white/10 hover:border-[#1B6FE8]/40 transition-colors duration-500"
          >
            <span className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-3">
              <CountUp start={0} end={750000} duration={3} separator="," useEasing />
            </span>
            <p className="text-white font-bold text-lg mb-2 leading-snug">
              Organizations Monitored
            </p>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              for fraud, waste, and abuse in federal grant programs — reducing review time from weeks to minutes for HHS GrantSolutions.
            </p>
          </motion.div>

          {/* Item 2 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col group relative pl-8 border-l border-white/10 hover:border-[#1B6FE8]/40 transition-colors duration-500"
          >
            <span className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-3">
              <CountUp start={0} end={249} duration={3} prefix="$" suffix="M" useEasing />
            </span>
            <p className="text-white font-bold text-lg mb-2 leading-snug">
              CDAO AI Testing & Evaluation BPA
            </p>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              Accelerating the deployment of safe, robust AI capabilities across the Department of Defense.
            </p>
          </motion.div>

          {/* Item 3 */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col group relative pl-8 border-l border-white/10 hover:border-[#1B6FE8]/40 transition-colors duration-500"
          >
            <span className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-3">
              <CountUp start={50} end={1} duration={3} suffix=" of " useEasing />
              <CountUp start={0} end={30} duration={3} useEasing />
            </span>
            <p className="text-white font-bold text-lg mb-2 leading-snug">
              Selected from <CountUp start={0} end={1300} duration={3} separator="," suffix="+" useEasing /> Applicants
            </p>
            <p className="text-white/40 text-sm leading-relaxed font-light">
              for VA Mission Daybreak to build predictive models addressing Veteran suicide — one of the most critical missions in America.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
