"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const timelineEvents = [
  {
    year: "2017",
    title: "Founded at JHU",
    desc: "Established by Dr. Jim Liew to bridge academic AI research with federal application."
  },
  {
    year: "2018",
    title: "1st Federal Blockchain",
    desc: "Built the first blockchain in the Federal government, managing $750B in HHS grants."
  },
  {
    year: "2019",
    title: "GCN Innovation Award",
    desc: "Awarded consecutive GCN Innovation Awards for the GrantSolutions AI Engine."
  },
  {
    year: "2020",
    title: "VA Tech Sprint Winner",
    desc: "First place for Patient Experience, addressing Veteran suicide through an empathetic AI chatbot."
  },
  {
    year: "2021",
    title: "$249M CDAO BPA",
    desc: "Awarded massive DoD blanket purchase agreement for AI Testing & Evaluation."
  },
  {
    year: "2024",
    title: "OCC AI Lab",
    desc: "8(a) Sole Source contract to establish the first AI Solutions Lab for the Treasury's OCC."
  },
  {
    year: "2025",
    title: "$50M Treasury IDIQ",
    desc: "Prime contract to deploy enterprise AI Coding and Chat tools across all Treasury bureaus."
  }
];

export default function ImpactTimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Create a horizontal scroll effect using vertical scroll progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Calculate total width to translate. 
  // 7 events * 400px width approx = 2800px to scroll through.
  // We'll move it by -75% of its width so the last item reaches the viewport.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#07080D]">
      
      {/* Sticky container holds the horizontal track */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center bg-[url('/images/grid-pattern.svg')] bg-[length:40px_40px] bg-repeat opacity-90">
        
        <div className="absolute inset-0 bg-[#07080D]/90 z-0"></div>

        {/* Section Header */}
        <div className="absolute top-24 md:top-32 left-6 md:left-20 z-20">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Growth & Impact</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Our Journey.
          </h2>
        </div>

        {/* Horizontal Scroll Track */}
        <motion.div 
          style={{ x }} 
          className="flex items-center gap-20 px-6 md:px-32 w-[max-content] relative z-10 pt-20"
        >
          {/* Continuous connection line */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10 -translate-y-1/2 z-0"></div>
          
          {/* Animated fill line based on scroll */}
          <motion.div 
            className="absolute top-1/2 left-0 h-[2px] bg-[#1B6FE8] -translate-y-1/2 z-0 origin-left"
            style={{ scaleX: scrollYProgress, width: '100%' }}
          />

          {timelineEvents.map((event, idx) => (
            <div key={idx} className="relative flex flex-col items-center w-[300px] shrink-0 group">
              
              {/* Year Bubble */}
              <div className="w-20 h-20 rounded-full bg-[#0A0C12] border-2 border-white/20 flex items-center justify-center text-white font-mono text-xl z-10 group-hover:border-[#1B6FE8] group-hover:bg-[#1B6FE8]/10 transition-colors duration-500 relative">
                {event.year}
                <div className="absolute inset-2 rounded-full border border-[#1B6FE8]/30 opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
              </div>

              {/* Connecting vertical dash */}
              <div className="w-px h-8 bg-[#1B6FE8]/50 my-4"></div>

              {/* Content Card */}
              <div className="bg-white/[0.03] border border-white/10 p-6 rounded-2xl group-hover:border-[#1B6FE8]/40 transition-colors duration-500 w-full text-center">
                <h3 className="text-xl font-bold text-white mb-3">{event.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{event.desc}</p>
              </div>
            </div>
          ))}

        </motion.div>
      </div>
    </section>
  );
}
