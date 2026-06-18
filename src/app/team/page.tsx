'use client';

import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import { team, interns, alumniDestinations } from '@/data/team';
import FooterSection from '@/components/sections/FooterSection';
import React, { useRef } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';

/* ---------- Uniform Team Member Card ---------- */
function TeamMemberCard({ member, index }: { member: typeof team[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 400, damping: 35 });
  const ySpring = useSpring(y, { stiffness: 400, damping: 35 });
  const rotateX = useTransform(ySpring, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], [-3, 3]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleMouseLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative rounded-2xl overflow-hidden border border-white/[0.08] hover:border-blue-600/40 transition-colors duration-500 cursor-default"
      >
        <div className="aspect-[3/4] relative overflow-hidden bg-[#0D0F17]">
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07080D] via-[#07080D]/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-[5.5rem] px-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
            <p className="text-white/70 text-[0.78rem] leading-relaxed line-clamp-5">
              {member.description}
            </p>
          </div>
          <div className="absolute bottom-0 inset-x-0 p-6 pt-8">
            <p className="text-white/35 font-mono text-[9px] uppercase tracking-[0.18em] mb-2 leading-tight">
              {member.affiliation}
            </p>
            <h3 className="text-[1.15rem] font-bold text-white tracking-tight leading-snug">
              {member.name}
            </h3>
            <p className="text-blue-500 font-mono text-[10px] mt-1.5 uppercase tracking-wider leading-tight">
              {member.role}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Intern Card ---------- */
function InternCard({ intern, index }: { intern: typeof interns[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
  return (
    <motion.div
      ref={ref}
      animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      className="relative border border-white/[0.07] rounded-2xl bg-white/[0.02] hover:border-blue-600/25 hover:bg-white/[0.04] transition-all duration-300 group flex flex-col overflow-hidden"
    >
      <div className="flex items-center gap-4 p-5 border-b border-white/[0.06]">
        <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ring-2 ring-white/10">
          <img
            src={intern.image}
            alt={intern.name}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="min-w-0">
          <p className="text-white font-semibold text-sm leading-tight truncate">{intern.name}</p>
          <p className="text-blue-500 text-[10px] font-mono mt-0.5 leading-tight">
            {intern.currentRole} &middot; {intern.currentOrg}
          </p>
        </div>
      </div>
      <div className="p-5 flex-1">
        <blockquote className="text-white/55 text-[0.78rem] leading-relaxed italic">
          &ldquo;{intern.quote}&rdquo;
        </blockquote>
      </div>
      <div className="px-5 pb-5">
        <p className="text-white/25 text-[10px] font-mono tracking-wider">{intern.degree}</p>
      </div>
    </motion.div>
  );
}

/* ---------- Page ---------- */
export default function TeamPage() {
  const gridBg = {
    backgroundImage: 'linear-gradient(rgba(27,111,232,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(27,111,232,0.15) 1px, transparent 1px)',
    backgroundSize: '60px 60px',
  };

  const ctaRef = useRef<HTMLDivElement>(null);
  const internRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.05 });
  const internInView = useInView(internRef, { once: true, amount: 0.05 });

  return (
    <div className="w-full bg-[#07080D] overflow-x-hidden">

      {/* Hero */}
      <div className="relative pt-40 pb-24 px-6 md:px-20 max-w-7xl mx-auto">
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none" style={gridBg} />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-blue-500 block" />
            <span className="font-mono text-xs tracking-widest uppercase text-blue-500">Our People</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
            The Team<span className="text-blue-500">.</span>
          </h1>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed font-light">
            Johns Hopkins faculty, legal and compliance experts, and academic scientists united by a mission to build AI that earns government trust.
          </p>
        </motion.div>
      </div>

      {/* Team Grid */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <TeamMemberCard key={member.id} member={member} index={i} />
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="mt-10 text-center text-white/20 font-mono text-xs uppercase tracking-widest"
        >
          Johns Hopkins University &middot; Baltimore, Maryland &middot; SBA 8(a) &middot; WOSB &middot; EDWOSB
        </motion.p>
      </div>

      {/* Quote Section */}
      <div className="px-6 md:px-20 max-w-5xl mx-auto pb-32">
        <div className="border-l-2 border-blue-500 pl-8 md:pl-12 py-4">
          <p className="text-2xl md:text-4xl font-light text-white leading-relaxed tracking-tight italic mb-6">
            "AI will bring both unprecedented promise and peril, therefore we're committed to training and mentoring the future generation of talent to fully embrace the promise and, at the same time, ethically mitigate the peril, of AI."
          </p>
          <p className="text-blue-500 font-mono tracking-widest uppercase text-sm font-semibold">
            - Susan An, CEO
          </p>
        </div>
      </div>

      {/* Culture & Benefits Section */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          
          {/* 01 Employees */}
          <div className="relative group">
            <div className="text-6xl font-black text-white/5 mb-6 group-hover:text-[#1B6FE8]/20 transition-colors duration-500">01</div>
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Employees</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                Health, dental, and vision insurance
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                401(k) with generous matching
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                HSA account for healthcare
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                Flexible work arrangements: remote work options and flexible hours
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                Paid time off
              </li>
            </ul>
          </div>

          {/* 02 Culture */}
          <div className="relative group">
            <div className="text-6xl font-black text-white/5 mb-6 group-hover:text-[#1B6FE8]/20 transition-colors duration-500">02</div>
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Culture</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                Innovation-driven & Collaborative environment
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                Continuous learning & Abundant mentorship
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                Inclusive Atmosphere & Employee-led initiatives
              </li>
              <li className="flex items-start gap-3 text-white/60 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                Flat structure: we value every team member's voice equally
              </li>
            </ul>
          </div>

          {/* 03 Commitment */}
          <div className="relative group">
            <div className="text-6xl font-black text-white/5 mb-6 group-hover:text-[#1B6FE8]/20 transition-colors duration-500">03</div>
            <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Commitment to diversity</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              We are deeply committed to building a team that is aligned with democratizing AI, so that we achieve nothing short of AI solutions that are fair, equitable and fully reflective of the rich diversity of the humanity we serve.
            </p>
          </div>

        </div>
      </div>

      {/* Join the Team CTA */}
      <div ref={ctaRef} className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <motion.div
          animate={{ opacity: ctaInView ? 1 : 0, y: ctaInView ? 0 : 30 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden border border-blue-600/20"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-[#07080D] to-[#0D0F17]" />
          <div className="relative z-10 p-12 md:p-20 flex flex-col md:flex-row items-start md:items-center gap-12">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-5">
                <span className="h-px w-8 bg-blue-500 block" />
                <span className="font-mono text-xs tracking-widest uppercase text-blue-500">Careers</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-5 leading-tight">
                Join the Mission<span className="text-blue-500">.</span>
              </h2>
              <p className="text-white/55 text-lg leading-relaxed max-w-xl mb-2">
                We are looking for engineers, data scientists, and policy experts who want their work to matter. Deployed in production, used by federal agencies, measured by mission outcomes.
              </p>
              <p className="text-white/30 text-sm font-mono mt-4">
                Small team. Big contracts. Direct access to government clients. Real AI, not slides.
              </p>
            </div>
            <div className="flex flex-col gap-4 flex-shrink-0">
              <Link
                href="/jobs"
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-semibold text-sm tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300"
              >
                View Open Roles
              </Link>
              <a
                href="mailto:jobs@sokat.com"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white/60 font-semibold text-sm tracking-widest uppercase rounded-full hover:border-white/50 hover:text-white transition-all duration-300"
              >
                <Mail className="w-3.5 h-3.5" />
                jobs@sokat.com
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 md:px-20 pb-32">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Intern Program */}
      <div ref={internRef} className="px-6 md:px-20 max-w-7xl mx-auto pb-20">
        <motion.div
          animate={{ opacity: internInView ? 1 : 0, y: internInView ? 0 : 24 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-8 bg-blue-500 block" />
            <span className="font-mono text-xs tracking-widest uppercase text-blue-500">Intern Program</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4 leading-tight">
            Today&apos;s Interns. Tomorrow&apos;s AI Leaders<span className="text-blue-500">.</span>
          </h2>
          <p className="text-white/45 text-lg max-w-2xl leading-relaxed font-light">
            We invest in the next generation of AI innovators, giving students real responsibility on live federal projects alongside JHU faculty and government partners.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {interns.map((intern, i) => (
            <InternCard key={intern.id} intern={intern} index={i} />
          ))}
        </div>

        {/* Alumni destinations */}
        <div className="border border-white/[0.07] rounded-2xl p-8 md:p-12 bg-white/[0.02]">
          <p className="text-white/30 font-mono text-[10px] uppercase tracking-[0.2em] mb-6">
            SoKat alumni have gone on to
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {alumniDestinations.map((dest, i) => (
              <span
                key={i}
                className="text-white/45 font-mono text-sm hover:text-white/80 transition-colors cursor-default"
              >
                {dest.org}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="pb-16" />
      <FooterSection />
    </div>
  );
}
