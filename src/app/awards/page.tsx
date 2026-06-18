'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import FooterSection from '@/components/sections/FooterSection';
import { awards } from '@/data/awards';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, Trophy } from 'lucide-react';

const years = ['All', ...Array.from(new Set(awards.map(a => a.year))).sort((a, b) => Number(b) - Number(a))];

export default function AwardsPage() {
  const [activeYear, setActiveYear] = useState('All');
  const filtered = activeYear === 'All' ? awards : awards.filter(a => a.year === activeYear);

  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-hidden selection:bg-[#1B6FE8]/30">
      <div className="pt-40 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#1B6FE8] block" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">Recognition</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
            Awards<span className="text-[#1B6FE8]">.</span>
          </h1>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed font-light mb-4">
            13 federal AI awards across 8 consecutive years. From the Department of Veterans Affairs to Treasury, our work has been recognized at the highest levels of government.
          </p>
          <div className="flex items-center gap-2 mb-16">
            <Trophy className="w-4 h-4 text-[#1B6FE8]" />
            <span className="text-[#1B6FE8] font-mono text-sm tracking-widest uppercase">{awards.length} Awards</span>
          </div>

          {/* Year filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {years.map(year => (
              <button
                key={year}
                onClick={() => setActiveYear(year)}
                className={`px-4 py-2 rounded-full font-mono text-xs tracking-widest uppercase transition-all duration-200 ${
                  activeYear === year
                    ? 'bg-[#1B6FE8] text-white'
                    : 'border border-white/10 text-white/40 hover:border-white/30 hover:text-white/70'
                }`}
              >
                {year}
              </button>
            ))}
          </div>

          {/* Awards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden border border-white/[0.07] rounded-2xl p-6 bg-white/[0.02] hover:border-[#1B6FE8]/30 hover:bg-white/[0.04] transition-all duration-300 flex flex-col"
              >
                {/* Watermark */}
                {award.logo && (
                  <div className="absolute -bottom-8 -right-8 w-40 h-40 opacity-[0.03] grayscale pointer-events-none group-hover:opacity-[0.08] group-hover:scale-105 transition-all duration-700">
                    <Image src={award.logo} alt="" fill className="object-contain" />
                  </div>
                )}
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4 gap-2">
                    <span className="font-mono text-[10px] text-[#1B6FE8] tracking-widest uppercase bg-[#1B6FE8]/10 px-2 py-1 rounded-md shrink-0">
                      {award.year}
                    </span>
                    <div className="flex items-center gap-2 text-right">
                      <span className="font-mono text-[10px] text-white/30 tracking-widest uppercase truncate max-w-[150px]">
                        {award.award}
                      </span>
                      {award.logo && (
                        <div className="relative w-8 h-8 rounded-full overflow-hidden bg-white/10 backdrop-blur-sm p-1 border border-white/20 shrink-0">
                          <Image src={award.logo} alt="" fill className="object-contain p-1 mix-blend-screen" />
                        </div>
                      )}
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-base leading-snug mb-3 flex-1">
                    {award.title}
                  </h3>
                <p className="text-white/45 text-sm leading-relaxed mb-4">
                  {award.description}
                </p>
                {award.url && (
                    <Link
                      href={award.url}
                      className="inline-flex items-center gap-1.5 text-[#1B6FE8] font-mono text-[10px] uppercase tracking-widest hover:text-white transition-colors mt-auto"
                    >
                      Learn More <ExternalLink className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <FooterSection />
    </div>
  );
}
