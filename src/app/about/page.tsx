'use client';

import { motion } from 'framer-motion';
import FooterSection from '@/components/sections/FooterSection';
import Link from 'next/link';

const pillars = [
  {
    number: '01',
    title: 'Johns Hopkins Research',
    description: 'Every AI system we build is grounded in peer-reviewed research from Johns Hopkins University faculty. Our scientific advisors include professors from JHU Carey Business School, the Bloomberg School of Public Health, and the Whiting School of Engineering.',
  },
  {
    number: '02',
    title: 'Federal-Grade Compliance',
    description: 'NIST AI RMF aligned. FedRAMP compatible. SBA 8(a) certified. We navigate the full complexity of federal acquisition and security requirements so our clients can focus on mission outcomes.',
  },
  {
    number: '03',
    title: 'Production AI, Not Slides',
    description: 'We ship. The first federal blockchain in 2018. Suicide ideation detection for 9M+ veterans. $750B in federal grants under AI risk management. Our work is deployed, measured, and accountable.',
  },
];

const milestones = [
  { year: '2018', event: 'Deployed the first blockchain in federal government (documented by Booz Allen & Hamilton)' },
  { year: '2019', event: 'Founded SoKat as a Johns Hopkins Technology Ventures affiliate' },
  { year: '2020', event: 'First federal AI award from the Department of Veterans Affairs' },
  { year: '2021', event: 'Suicide ideation AI deployed for 9M+ veterans at the VA' },
  { year: '2022', event: 'Expanded to Department of Treasury and CMS as sole-source AI partner' },
  { year: '2023', event: 'AI Risk Management for $750B in federal grants under HHS GrantSolutions' },
  { year: '2024', event: '8(a) sole source contract for OCC AI Solutions Lab' },
  { year: '2025', event: '$50M Treasury OCIO prime contract for AI Coding + Chat Tools' },
];

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-hidden selection:bg-[#1B6FE8]/30">

      {/* Hero */}
      <div className="pt-40 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-[#1B6FE8] block" />
            <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">About SoKat</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-none">
            Who We Are<span className="text-[#1B6FE8]">.</span>
          </h1>
          <p className="text-white/55 text-xl max-w-3xl leading-relaxed font-light mb-6">
            SoKat is a Johns Hopkins-affiliated federal AI company. We build production AI systems for U.S. government agencies — not proofs of concept, not pilot programs, not slide decks. Real systems, in production, measured by outcomes.
          </p>
          <p className="text-white/40 text-lg max-w-3xl leading-relaxed font-light">
            As an SBA 8(a) Certified, WOSB, and EDWOSB firm, we operate at the intersection of cutting-edge research and federal mission delivery. Our team of Johns Hopkins faculty, legal experts, and AI scientists has earned 13 federal AI awards across 8 consecutive years.
          </p>
        </motion.div>
      </div>

      {/* Three Pillars */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.number}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border border-white/[0.07] rounded-2xl p-8 bg-white/[0.02] hover:border-[#1B6FE8]/25 transition-all duration-300"
            >
              <span className="font-mono text-[#1B6FE8]/40 text-4xl font-black mb-6 block">{p.number}</span>
              <h3 className="text-white font-bold text-xl mb-4 tracking-tight">{p.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="flex items-center gap-3 mb-12">
          <span className="h-px w-8 bg-[#1B6FE8] block" />
          <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">History</span>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#1B6FE8] via-[#1B6FE8]/30 to-transparent" />
          <div className="space-y-10 pl-10">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <div className="absolute -left-[2.65rem] top-1 w-3 h-3 rounded-full bg-[#1B6FE8] border-2 border-[#07080D]" />
                <div className="flex items-start gap-6">
                  <span className="font-mono text-[#1B6FE8] text-sm font-bold tracking-widest flex-shrink-0 w-12">{m.year}</span>
                  <p className="text-white/60 text-sm leading-relaxed">{m.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="border border-[#1B6FE8]/20 rounded-3xl p-12 md:p-20 bg-gradient-to-br from-[#1B6FE8]/5 to-transparent text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-5">
            Ready to work together<span className="text-[#1B6FE8]">?</span>
          </h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            We accept new work through 8(a) sole-source, GWAC task orders, and competitive awards. Let us know what your agency needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#1B6FE8] text-white font-semibold text-sm tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              Get In Touch
            </Link>
            <Link
              href="/capabilities"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white/60 font-semibold text-sm tracking-widest uppercase rounded-full hover:border-white/50 hover:text-white transition-all duration-300"
            >
              Our Capabilities
            </Link>
          </div>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
