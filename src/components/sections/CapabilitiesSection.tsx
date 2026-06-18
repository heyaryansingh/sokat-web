"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { BrainCircuit, GraduationCap, Link2, Database, CodeSquare, Smartphone } from "lucide-react";
import { useRouter } from "next/navigation";
import { capabilities } from "@/data/capabilities";
import TiltCard from "@/components/ui/TiltCard";

// Deterministic stagger delays (avoids Math.random hydration mismatch)
const BLOCK_DELAYS = [0, 0.4, 0.8, 1.2, 0.6, 1.0, 0.2, 0.9, 0.3, 0.7, 1.1, 0.5,
                      0.15, 0.85, 0.35, 0.65, 1.05, 0.25, 0.75, 0.45, 0.95, 0.55,
                      0.1, 0.9, 0.3, 0.7, 0.5, 1.1, 0.2, 0.8, 0.4, 1.0];
const BAR_DURATIONS = [1.8, 2.4, 1.6, 2.8, 2.0, 2.2, 1.9, 2.5, 1.7, 2.3, 2.1, 2.6,
                       1.8, 2.4, 2.0, 1.9, 2.3, 2.7, 1.6, 2.2];

import Image from "next/image";

const VisualAI = () => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#1B6FE8]/20 to-[#07080D]">
    <div className="absolute top-4 left-4 w-24 h-24 opacity-80 mix-blend-screen shadow-2xl rounded-full overflow-hidden border border-white/10 bg-black/50 p-2">
      <img src="/images/contracts/cdao.png" alt="CDAO" className="w-full h-full object-contain" />
    </div>
    <div className="absolute bottom-8 right-8 w-28 h-28 opacity-90 shadow-2xl rounded-full overflow-hidden border border-white/10 bg-white p-2 transform rotate-6">
      <img src="/images/clients/occ.jpg" alt="OCC" className="w-full h-full object-contain" />
    </div>
    <div className="absolute top-12 right-12 w-20 h-20 opacity-70 mix-blend-screen shadow-2xl rounded-full overflow-hidden border border-white/10 bg-black/50 p-2 transform -rotate-12">
      <img src="/images/clients/va.jpg" alt="VA" className="w-full h-full object-contain" />
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-transparent opacity-80" />
    <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="w-[150%] h-[150%] border border-[#1B6FE8]/10 rounded-full absolute pointer-events-none" />
  </div>
);

const VisualBlockchain = () => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#07080D] to-[#1B6FE8]/20">
    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_center,rgba(27,111,232,0.8)_0%,transparent_70%)]" />
    <div className="relative w-40 h-40 opacity-90 shadow-2xl rounded-2xl overflow-hidden border border-[#1B6FE8]/30 bg-white p-4 backdrop-blur-xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
      <img src="/images/clients/hhs.png" alt="HHS" className="w-full h-full object-contain" />
    </div>
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
  </div>
);

const VisualData = () => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#030305]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(200,164,74,0.15)_0%,transparent_60%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(27,111,232,0.15)_0%,transparent_60%)]" />
    
    <div className="absolute top-1/4 left-8 w-32 h-32 opacity-90 shadow-[0_0_40px_rgba(200,164,74,0.2)] rounded-xl overflow-hidden border border-white/10 bg-white p-3 transform -rotate-6">
      <img src="/images/clients/irs.png" alt="IRS" className="w-full h-full object-contain" />
    </div>
    
    <div className="absolute bottom-12 right-6 w-48 h-32 opacity-70 shadow-2xl rounded-xl overflow-hidden border border-white/10 bg-black/60 transform rotate-2">
      <img src="/images/treasury-building.jpg" alt="Treasury" className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-500" />
    </div>
    
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#030305] opacity-90" />
  </div>
);

const VisualEducation = () => (
  <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-[#030305]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(27,111,232,0.15)_0%,transparent_60%)]" />
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(200,164,74,0.1)_0%,transparent_60%)]" />
    
    <div className="absolute top-1/4 left-10 w-28 h-28 opacity-90 shadow-2xl rounded-full overflow-hidden border border-white/10 bg-white p-3 transform -rotate-6 z-10">
      <img src="/images/awards/occ.avif" alt="OCC" className="w-full h-full object-contain" />
    </div>
    
    <div className="absolute bottom-1/4 right-10 w-32 h-32 opacity-95 shadow-2xl rounded-full overflow-hidden border border-white/10 bg-white p-4 transform rotate-12 z-20">
      <img src="/images/clients/VA.png" alt="VA" className="w-full h-full object-contain" />
    </div>

    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 opacity-90 shadow-[0_0_40px_rgba(27,111,232,0.3)] rounded-full overflow-hidden border border-[#1B6FE8]/30 bg-white p-5 z-30">
      <img src="/images/clients/CMS.png" alt="CMS" className="w-full h-full object-contain" />
    </div>
    
    <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-[#07080D]/40 opacity-80 pointer-events-none z-40" />
  </div>
);

const VisualSoftware = () => (
  <div className="absolute inset-0 bg-[#030305] overflow-hidden flex items-center justify-center">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(27,111,232,0.2)_0%,transparent_70%)]" />
    
    <div className="flex gap-6 items-center z-10">
      <div className="w-28 h-28 opacity-90 shadow-2xl rounded-full overflow-hidden border border-white/10 bg-white p-3">
        <img src="/images/clients/cms.png" alt="CMS" className="w-full h-full object-contain" />
      </div>
      <div className="w-32 h-32 opacity-90 shadow-2xl rounded-full overflow-hidden border border-[#1B6FE8]/30 bg-white p-4">
        <img src="/images/clients/gsa.png" alt="GSA" className="w-full h-full object-contain" />
      </div>
    </div>
    
    <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] to-transparent opacity-60 pointer-events-none" />
  </div>
);

const VisualMobile = () => (
  <div className="absolute inset-0 bg-[#030305] overflow-hidden">
    <img src="/images/team-mural.jpg" alt="SoKat Team" className="absolute inset-0 w-full h-full object-cover opacity-50 filter grayscale mix-blend-lighten" />
    <div className="absolute inset-0 bg-gradient-to-br from-[#1B6FE8]/40 to-[#07080D]/90 mix-blend-multiply" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-transparent to-transparent opacity-100" />
    <div className="absolute bottom-6 left-6 text-white/50 font-mono text-[10px] tracking-widest uppercase">
      Human-Centered Design
    </div>
  </div>
);

import Link from "next/link";
const capabilityLinks: Record<string, string> = {
  "Artificial Intelligence Solutions": "/capabilities/artificial-intelligence",
  "AI Education & Training": "/capabilities/ai-education",
  "Blockchain": "/capabilities/blockchain",
  "Data Science": "/capabilities/data-science",
  "Cloud & Infrastructure": "/capabilities/cloud-infrastructure",
  "Mobile Applications": "/capabilities/mobile-applications",
};


const VISUALS: Record<string, React.ReactNode> = {
  "Artificial Intelligence Solutions": <VisualAI />,
  "AI Education & Training": <VisualEducation />,
  "Blockchain": <VisualBlockchain />,
  "Cloud & Infrastructure": <VisualSoftware />,
  "Data Science": <VisualData />,
};

export default function CapabilitiesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const updateRange = () => {
      if (trackRef.current && window.innerWidth >= 768) {
        // Total width of track minus viewport width plus a massive padding buffer
        // to guarantee the very last card sweeps fully onto the screen
        setScrollRange(trackRef.current.scrollWidth - window.innerWidth + 800);
      } else {
        setScrollRange(0); // disable horizontal on mobile
      }
    };
    
    updateRange();
    window.addEventListener("resize", updateRange);
    return () => window.removeEventListener("resize", updateRange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Apply a buttery smooth physics spring to the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const x = useTransform(smoothProgress, [0, 1], [0, -scrollRange]);

  return (
    <section 
      ref={containerRef} 
      className="relative bg-[#07080D] w-full"
      style={{ height: scrollRange > 0 ? `calc(${scrollRange}px + 100vh)` : 'auto' }}
    >
      {/* Dynamic Sticky Container */}
      <div className="md:sticky md:top-0 h-auto md:h-screen w-full overflow-hidden flex flex-col justify-center pt-8 md:pt-12 pb-12">
        
        {/* Header Block (Tighter margins to avoid top cut-off) */}
        <div className="px-6 md:px-20 max-w-[100rem] mx-auto w-full mb-4 shrink-0">
          <div className="flex items-center gap-4 mb-2">
            <span className="h-px w-10 bg-[#1B6FE8] block" />
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">What We Build</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none mb-6">
            Capabilities<span className="text-[#1B6FE8]">.</span>
          </h2>
          <p className="text-white/45 text-xl max-w-2xl leading-relaxed font-light mb-8">
            End-to-end AI systems engineered for the unique constraints of federal contracting.
          </p>
        </div>

        {/* Horizontal Scroll Track */}
        <div className="pl-0 pb-12">
          <motion.div 
            ref={trackRef}
            style={scrollRange > 0 ? { x } : {}}
            className="flex flex-col md:flex-row gap-6 md:gap-8 flex-nowrap w-max px-6 md:px-20 min-h-min pb-8 md:pb-12"
          >
            {capabilities.map((cap, i) => {
              const href = capabilityLinks[cap.title] ?? "/capabilities";
              return (
                <div
                  key={cap.id}
                  className="w-full md:w-[600px] shrink-0 h-[380px]"
                >
                  <TiltCard>
                    <div
                      onClick={(e) => {
                        // Prevent navigation if a child link was clicked
                        if ((e.target as HTMLElement).closest('a')) return;
                        router.push(href);
                      }}
                      className="group cursor-pointer relative flex flex-col rounded-2xl overflow-hidden border border-white/[0.08] hover:border-[#C5A028]/50 hover:shadow-[0_0_40px_rgba(197,160,40,0.15)] transition-all duration-500 bg-gradient-to-br from-[#0A0C13] to-[#0D101A] h-full"
                    >
                      <div className="relative h-32 overflow-hidden flex-shrink-0 bg-black">
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C13] to-transparent z-10" />
                        {VISUALS[cap.title] ?? <VisualAI />}
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-[#1B6FE8]/70 text-[10px] font-mono uppercase tracking-widest border border-[#1B6FE8]/20 px-2 py-0.5 rounded-md">
                            {cap.outcome ?? "Federal Grade"}
                          </span>
                        </div>
                        <h3 className="text-white font-bold text-xl tracking-tight mb-2">{cap.title}</h3>
                        <p className="text-white/45 text-sm leading-relaxed flex-1 mb-4">
                          {cap.description}
                        </p>
                        {cap.subServices && cap.subServices.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-auto">
                            {cap.subServices.slice(0, 3).map((s: { label: string, href: string }, idx: number) => (
                              <Link
                                key={idx}
                                href={s.href}
                                className="text-white/40 hover:text-white hover:bg-white/10 transition-colors text-[10px] font-mono bg-white/[0.04] border border-white/[0.06] px-2 py-0.5 rounded-full z-20 relative"
                              >
                                {s.label}
                              </Link>
                            ))}
                            {cap.subServices.length > 3 && (
                              <span className="text-white/20 text-[10px] font-mono">+{cap.subServices.length - 3} more</span>
                            )}
                          </div>
                        )}
                        <div className="mt-4 flex items-center gap-1.5 text-[#1B6FE8] font-mono text-[10px] uppercase tracking-widest group-hover:gap-2.5 transition-all duration-300">
                          <span>Explore</span>
                          <span>&rarr;</span>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
