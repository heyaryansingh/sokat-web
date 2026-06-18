"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Link from "next/link";
import Typed from "typed.js";
import { Terminal } from "lucide-react";
import ParticleField from "@/components/ui/ParticleField";
import { WordReel } from "@/components/ui/WordReel";
import { AgencyMarquee } from "@/components/ui/AgencyMarquee";
import CountUp from "react-countup";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

const FederalGlobe = dynamic(() => import('@/components/3d/FederalGlobe'), { ssr: false });

const checks = [
  "NIST AI RMF Aligned",
  "Federal Award-Winning",
  "Measurable ROI",
  "Proven Delivery",
  "Explainable AI",
];

function ScrollIndicator() {
  const [visible, setVisible] = useState(true);
  
  useEffect(() => {
    const onScroll = () => { if (window.scrollY > 100) setVisible(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0, y: 10 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs tracking-widest uppercase text-white/30">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Typed.js Initialization
    if (!typedRef.current) return;
    const typed = new Typed(typedRef.current, {
      strings: [
        "First federal blockchain deployed in 2018...",
        "Suicide ideation AI for 9M+ veterans at VA...",
        "Sole-source AI partner at Treasury, OCC, VA, CMS...",
        "$750 billion in federal grants under AI risk management...",
        "13 federal AI awards — 8 consecutive years...",
      ],
      typeSpeed: 35,
      backSpeed: 15,
      backDelay: 2500,
      loop: true,
      showCursor: true,
      cursorChar: "|",
    });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-element",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: "power3.out", delay: 0.1 }
      );
      
      gsap.fromTo(
        ".hero-check",
        { opacity: 0, x: -10 },
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.1, ease: "power2.out", delay: 1.0 }
      );
    }, containerRef);

    return () => {
      ctx.revert();
      typed.destroy();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100vh] bg-[#000000] overflow-hidden flex flex-col justify-between border-b border-white/5">
      
      {/* Particle Background */}
      <ParticleField />

      {/* Subtle background glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-[#1B6FE8]/10 rounded-full blur-[150px]" />
      </div>

      {/* Main Hero Content Area */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-16 w-full flex-grow flex items-center pt-24 pointer-events-none">
        <div className="max-w-3xl relative z-30 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-[#1B6FE8] block" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">
              SoKat's Mission: Benefit Humanity
            </span>
          </motion.div>

          <h1
            className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none mb-6 drop-shadow-2xl"
          >
            <span className="text-white">Intelligent</span>
            <br />
            <span className="text-[#1B6FE8]">Systems for</span>
            <br />
            <span className="text-white">Government.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/55 text-lg md:text-xl max-w-xl leading-relaxed mb-6 font-light"
          >
            We build mission-ready AI systems for the U.S. federal government — from the VA to the Department of Treasury — grounded in Johns Hopkins research.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/capabilities"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1B6FE8] text-white font-semibold text-sm tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300 hover:shadow-[0_0_40px_rgba(27,111,232,0.4)]"
            >
              Our Capabilities
            </Link>
            <Link
              href="/awards"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/20 text-white/70 font-semibold text-sm tracking-widest uppercase rounded-full hover:border-white/50 hover:text-white transition-all duration-300"
            >
              Past Performance
            </Link>
          </motion.div>

          {/* Typed terminal line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="mt-6 flex items-center gap-2.5 font-mono text-xs text-white/35"
          >
            <Terminal className="w-3 h-3 text-blue-500 flex-shrink-0" />
            <span ref={typedRef} className="text-white/50" />
          </motion.div>
        </div>

        {/* Right side of hero — Federal Globe */}
        <div className="absolute right-[-5%] top-0 h-full w-full lg:w-3/5 flex items-center justify-center lg:pointer-events-auto z-10 overflow-visible">
          <div className="relative w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] lg:w-[3400px] lg:h-[3400px] lg:translate-x-[-10%] lg:translate-y-[35%] opacity-80">
            <FederalGlobe />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/5 px-6 md:px-16 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <span className="text-white/20 font-mono text-[10px] uppercase tracking-widest">
          Johns Hopkins University &middot; Baltimore, MD
        </span>
        <span className="text-white/20 font-mono text-[10px] uppercase tracking-widest">
          Est. 2019
        </span>
      </div>
    </section>
  );
}
