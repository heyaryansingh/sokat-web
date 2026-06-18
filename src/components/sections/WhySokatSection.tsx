"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, LineChart, Award, Building2, Network } from "lucide-react";

const features = [
  {
    title: "Secure",
    description: "NIST-Aligned Development with Zero Security Breaches",
    icon: <ShieldCheck className="w-5 h-5 text-[#1B6FE8]" />,
  },
  {
    title: "Defensible",
    description: "$30M+ Documented Cost Savings",
    icon: <LineChart className="w-5 h-5 text-[#1B6FE8]" />,
  },
  {
    title: "State-of-the-Art",
    description: "13 Federal Innovation Awards",
    icon: <Award className="w-5 h-5 text-[#1B6FE8]" />,
  },
  {
    title: "Proven",
    description: "750,000+ Organizations Processed",
    icon: <Building2 className="w-5 h-5 text-[#1B6FE8]" />,
  },
  {
    title: "Transparent",
    description: "100% Explainable Models for Mission-Critical Decisions",
    icon: <Network className="w-5 h-5 text-[#1B6FE8]" />,
  },
];

export default function WhySokatSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section ref={containerRef} className="w-full py-28 bg-[#030305] relative overflow-hidden border-y border-white/5">
      {/* Background accents */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-[#1B6FE8]/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#C5A028]/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Main Messaging */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-8 bg-[#1B6FE8] block" />
              <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">Why SoKat</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-8 leading-[1.1]">
              Enterprise-Grade AI <br/>
              <span className="text-[#1B6FE8]">Built for the Mission.</span>
            </h2>
            
            <p className="text-white/60 text-xl leading-relaxed mb-8 font-light">
              SoKat's team of AI researchers and engineers build and deliver state-of-the-art, enterprise-grade AI systems for your requirements, your data and your security mandates.
            </p>

            <div className="w-full h-px bg-white/10 mb-8" />
            
            <p className="text-white/80 font-medium">
              With SoKat, federal agencies can check off the critical requirements for their AI programs:
            </p>
          </motion.div>

          {/* Right: Requirements Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {features.map((req, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, delay: 0.3 + (idx * 0.1) }}
                  className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.04] hover:border-[#1B6FE8]/30 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#1B6FE8]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                    {req.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{req.title}</h3>
                  <p className="text-sm text-white/50">{req.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
