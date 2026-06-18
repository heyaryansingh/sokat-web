'use client';

import { motion } from 'framer-motion';
import FooterSection from '@/components/sections/FooterSection';
import { interns } from '@/data/team';

const benefits = {
  employees: [
    "Health, dental, and vision insurance",
    "401(k) with generous matching",
    "HSA account for healthcare",
    "Flexible work arrangements: remote work options and flexible hours",
    "Paid time off",
  ],
  culture: [
    "Innovation-driven environment",
    "Collaborative team culture",
    "Continuous learning opportunities",
    "Abundant mentorship from JHU faculty",
    "Inclusive atmosphere",
    "Employee-led initiatives",
    "Flat structure: every team member's voice equally valued",
  ],
  diversity: "We are deeply committed to building a team aligned with democratizing AI, so that we achieve nothing short of AI solutions that are fair, equitable and fully reflective of the rich diversity of the humanity we serve.",
};

const alumnae = "Our past interns and team members hail from Johns Hopkins University, Princeton, Cornell, University of Chicago, Thomas Jefferson HS and have gone on to Computer Science programs at Harvard, Carnegie Mellon, Penn, U Michigan, JHU and careers at Meta, Goldman Sachs, Amazon, Microsoft, and various technology and finance firms.";

export default function JobsPage() {
  return (
    <div className="w-full min-h-screen bg-[#07080D] pt-32 selection:bg-[#1B6FE8]/30 overflow-x-hidden relative">
      <div className="px-6 md:px-20 max-w-7xl mx-auto mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Join Our Team</span>
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8 leading-none">
            Ready to learn, to build, <span className="text-[#1B6FE8]">to innovate?</span>
          </h1>
          <p className="text-white/80 text-xl leading-relaxed font-light mb-10">
            We're seeking the most curious minds who are driven to explore new technology frontiers.
          </p>
          <a href="mailto:jobs@sokat.com" className="inline-block px-8 py-4 bg-[#1B6FE8] text-white font-bold tracking-wide text-sm uppercase hover:bg-white hover:text-black transition-colors rounded-full shadow-[0_0_40px_rgba(27,111,232,0.3)]">
            Email Us at jobs@sokat.com
          </a>
        </motion.div>

        {/* CEO Quote */}
        <div className="mt-32 max-w-4xl mx-auto text-center">
          <blockquote className="text-2xl md:text-4xl text-white font-light leading-snug mb-8">
            "AI will bring both unprecedented promise and peril, therefore we're committed to training and mentoring the future generation of talent to fully embrace the promise and, at the same time, ethically mitigate the peril, of AI."
          </blockquote>
          <p className="text-[#1B6FE8] font-mono uppercase tracking-widest text-sm font-bold">— Susan An, CEO</p>
        </div>

        {/* 3-Column Benefits */}
        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="text-5xl font-black text-white/5 mb-6">01</div>
            <h3 className="text-2xl font-bold text-white mb-6">Benefits</h3>
            <ul className="space-y-4">
              {benefits.employees.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#1B6FE8] font-bold mt-1">✓</span>
                  <span className="text-white/70">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-5xl font-black text-white/5 mb-6">02</div>
            <h3 className="text-2xl font-bold text-white mb-6">Culture</h3>
            <ul className="space-y-4">
              {benefits.culture.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#1B6FE8] font-bold mt-1">✓</span>
                  <span className="text-white/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-5xl font-black text-white/5 mb-6">03</div>
            <h3 className="text-2xl font-bold text-white mb-6">Diversity</h3>
            <p className="text-white/70 leading-relaxed border-l-2 border-[#1B6FE8]/50 pl-4 py-2">
              {benefits.diversity}
            </p>
          </div>
        </div>

        {/* Alumni Pipeline */}
        <div className="mt-32 pt-20 border-t border-white/5 text-center">
          <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm mb-6 block">Our Past Interns</span>
          <p className="text-xl text-white/80 max-w-4xl mx-auto leading-relaxed mb-12">
            {alumnae}
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-white/40 font-bold tracking-widest uppercase text-xl">
            <span>NIH</span><span>JHU APL</span><span>Google</span><span>Tesla</span><span>Avalo</span><span>J.P. Morgan</span>
          </div>
        </div>

        {/* Intern Quotes */}
        <div className="mt-32 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white">Intern Voices</h2>
          </div>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {interns.map((intern, idx) => (
              <div key={idx} className="break-inside-avoid bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 hover:border-[#1B6FE8]/30 transition-colors">
                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light italic">
                  "{intern.quote}"
                </p>
                <div className="pt-4 border-t border-white/5">
                  <h4 className="text-white font-semibold mb-1">{intern.name}</h4>
                  <p className="text-[#1B6FE8] text-xs font-mono uppercase tracking-wide">Now: {intern.currentRole}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      <FooterSection />
    </div>
  );
}
