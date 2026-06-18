'use client';

import { motion, AnimatePresence } from 'framer-motion';
import FooterSection from '@/components/sections/FooterSection';
import React, { useState } from 'react';
import { BookOpen, ArrowRight } from 'lucide-react';
import { publications } from '@/data/publications';
import Link from 'next/link';

const categories = ["All", "Federal AI", "Finance", "Finance/ML", "Blockchain", "AI"];

export default function ResearchPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPapers = activeCategory === "All"
    ? publications
    : publications.filter(p => p.category === activeCategory);

  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-hidden selection:bg-[#1B6FE8]/30 pt-32">
      <div className="px-6 md:px-20 max-w-[100rem] mx-auto mb-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:w-2/3"
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Academic Rigor</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-none">
            Research Library.
          </h1>
          <p className="text-gray-400 text-xl md:text-2xl max-w-3xl leading-relaxed font-light">
            A repository of our academic foundations, open-source contributions, and white papers detailing the methodologies behind our mission-ready systems.
          </p>
        </motion.div>
      </div>

      <div className="px-6 md:px-20 max-w-[100rem] mx-auto mb-10">
        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-mono text-sm uppercase tracking-wider transition-colors ${
                activeCategory === cat
                  ? 'bg-[#1B6FE8] text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 md:px-20 max-w-[100rem] mx-auto pb-40 relative z-10">
        {/* Featured Paper */}
        <div className="mb-16 bg-gradient-to-br from-[#1B6FE8]/10 to-transparent border border-[#1B6FE8]/20 rounded-3xl p-10">
          <p className="text-[#1B6FE8] font-mono text-xs uppercase tracking-widest mb-4">Featured · 2025</p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">McIntyre and Liew Model</h2>
          <p className="text-white/60 leading-relaxed mb-6 max-w-2xl">
            SoKat's President Dr. Jim Liew and Deputy CIO of OCC introduced an AI-assisted ROI model for federal AI use cases, analyzing 1,754 AI initiatives across 37 agencies.
          </p>
          <Link href="/research/mcintyre-liew-model-ai-impact" className="inline-flex items-center gap-2 text-[#1B6FE8] font-mono text-sm uppercase tracking-widest hover:text-white transition-colors">
            Read Paper <ArrowRight size={14} />
          </Link>
        </div>

        <div className="flex flex-col gap-0 border-t border-white/10">
          <AnimatePresence mode="popLayout">
            {filteredPapers.map((paper, idx) => (
              <motion.div
                key={paper.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="group relative border-b border-white/10 py-8 hover:border-[#1B6FE8]/50 transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#1B6FE8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />

                <Link href={`/research/${paper.slug}`} className="block">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                    <div className="flex items-start gap-6 md:w-3/4">
                      <div className="flex flex-col gap-3">
                        <span className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#1B6FE8] transition-colors leading-tight tracking-tight">
                          {paper.title}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="text-white/30 font-mono text-xs uppercase tracking-widest">{paper.category}</span>
                      <span className="text-white/30 font-mono text-xs">{paper.year}</span>
                      <ArrowRight size={16} className="text-white/30 group-hover:text-[#1B6FE8] transition-colors" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
