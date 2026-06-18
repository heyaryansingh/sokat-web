"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { awards } from "@/data/awards";
import { Trophy, ArrowRight, ShieldCheck, Award } from "lucide-react";
import Image from "next/image";

// Helper to determine category for filter chips
const getCategory = (award: typeof awards[0]) => {
  const text = (award.title + " " + award.description).toLowerCase();
  if (text.includes("blockchain") || text.includes("defi")) return "Blockchain";
  if (text.includes("data") || text.includes("analytics")) return "Data Science";
  return "AI"; // Default to AI
};

// Helper for watermarks
const getWatermark = (id: string) => {
  if (id.includes('va')) return '/images/clients/va.jpg';
  if (id.includes('irs')) return '/images/clients/irs.png';
  if (id.includes('gsa')) return '/images/clients/gsa.png';
  if (id.includes('cdao') || id.includes('dod')) return '/images/contracts/cdao.png';
  if (id.includes('occ')) return '/images/clients/occ.jpg';
  return null;
};

export function AwardCard({ award }: { award: typeof awards[0] }) {
  const isVAMission = award.id === 'va-mission-daybreak';
  const watermark = getWatermark(award.id);

  return (
    <div className={`group relative rounded-2xl p-8 hover:bg-white/[0.04] transition-all duration-300 h-full flex flex-col overflow-hidden ${
      isVAMission 
        ? "bg-gradient-to-br from-[#1B6FE8]/20 to-[#07080D] border border-[#1B6FE8]/40 shadow-[0_0_30px_rgba(27,111,232,0.15)]" 
        : "bg-white/[0.02] border border-white/10 hover:border-[#1B6FE8]/30"
    }`}>
      {/* Watermark */}
      {watermark && (
        <div className="absolute -right-10 -bottom-10 w-48 h-48 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity pointer-events-none mix-blend-screen">
          <Image src={watermark} alt="Agency Seal" fill className="object-contain" />
        </div>
      )}

      {isVAMission && (
        <div className="absolute top-0 right-0 bg-[#1B6FE8] text-white text-[10px] uppercase font-bold tracking-widest px-4 py-1.5 rounded-bl-xl shadow-lg flex items-center gap-2">
          <ShieldCheck size={12} /> 1 of 30 / 1,300+ Applicants
        </div>
      )}

      <div className="flex items-center gap-3 mb-6 relative z-10">
        <span className="text-sm font-mono text-[#1B6FE8]">{award.year}</span>
        <span className="w-1 h-1 rounded-full bg-white/20"></span>
        <span className="text-[10px] uppercase tracking-wider text-white/50 px-3 py-1 rounded-full border border-white/10 bg-black/20">
          {award.award}
        </span>
      </div>
      
      <h3 className={`font-bold leading-snug mb-3 relative z-10 ${isVAMission ? "text-2xl text-white" : "text-xl text-white/90"}`}>
        {award.title}
      </h3>
      
      <p className="text-white/60 text-sm leading-relaxed mb-8 flex-grow relative z-10">
        {award.description}
      </p>
      
      {award.url && (
        <a href={award.url} target="_blank" rel="noopener noreferrer"
          className="text-[#1B6FE8] text-xs font-mono uppercase tracking-widest hover:text-white flex items-center gap-2 group-hover:gap-3 transition-all mt-auto relative z-10 w-fit">
          Read Release <ArrowRight size={14} />
        </a>
      )}
    </div>
  );
}

export default function AwardsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", "AI", "Blockchain", "Data Science"];

  const filteredAwards = activeCategory === "All"
    ? awards
    : awards.filter(a => getCategory(a) === activeCategory);

  return (
    <div className="w-full bg-[#07080D] py-32 px-6 relative border-t border-white/5">
      <div className="max-w-[100rem] mx-auto">
        
        {/* Header & Stats Bar */}
        <div className="mb-20 flex flex-col lg:flex-row gap-12 justify-between items-end relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <Trophy className="w-6 h-6 text-[#1B6FE8]" />
              <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Hall of Records</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-none mb-6">
              Proven <span className="text-[#1B6FE8]">Excellence.</span>
            </h2>
            <p className="text-gray-400 text-xl leading-relaxed font-light">
              Pioneering technical solutions recognized at the highest levels of the federal government.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-wrap gap-8 shrink-0 backdrop-blur-sm">
            <div>
              <p className="text-4xl font-bold text-white mb-1">13</p>
              <p className="text-white/40 font-mono text-xs uppercase tracking-wider">Federal Awards</p>
            </div>
            <div className="w-px bg-white/10 hidden sm:block"></div>
            <div>
              <p className="text-4xl font-bold text-white mb-1">5</p>
              <p className="text-white/40 font-mono text-xs uppercase tracking-wider">Agency Partners</p>
            </div>
            <div className="w-px bg-white/10 hidden sm:block"></div>
            <div>
              <p className="text-4xl font-bold text-[#C5A028] mb-1">$300M+</p>
              <p className="text-[#C5A028]/60 font-mono text-xs uppercase tracking-wider">Contract Value</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full font-mono text-sm uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-[#1B6FE8] text-white shadow-[0_0_20px_rgba(27,111,232,0.3)]' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-transparent hover:border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredAwards.map((award, index) => (
              <motion.div
                key={award.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <AwardCard award={award} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
