'use client';

import { motion } from 'framer-motion';
import FooterSection from '@/components/sections/FooterSection';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import Link from 'next/link';

const governmentClients = [
  {
    name: "Office of the Comptroller of the Currency (OCC)",
    description: "SoKat is proud to help OCC stand up their first AI Solutions Lab.",
    logo: "/images/clients/occ.jpg",
    caseStudyUrl: "https://www.sokat.com/occaisolutionslab",
  },
  {
    name: "Department of Veterans Affairs (VA)",
    description: "AI Advisor providing governance and strategy consulting, AI prototypes and solutions including suicide ideation detection models for 9M+ veterans.",
    logo: "/images/clients/va.jpg",
    caseStudyUrl: "https://www.sokat.com/ssie",
  },
  {
    name: "Internal Revenue Service (IRS)",
    description: "Received award to develop prototype for AI-based application to improve taxpayer experience using Augmented Reality.",
    logo: "/images/clients/irs.png",
    caseStudyUrl: "https://www.sokat.com/irspilotaward",
  },
  {
    name: "HHS GrantSolutions",
    description: "AI/ML engine powering GrantSolutions Recipient Insight to predict audit risk across 750,000 organizations and $750B in federal grants.",
    logo: "/images/clients/hhs.png",
    caseStudyUrl: null,
  },
  {
    name: "General Services Administration (GSA)",
    description: "Multiple federal challenge wins and prime contract holder on 8(a) STARS III GWAC.",
    logo: "/images/clients/gsa.png",
    caseStudyUrl: null,
  },
  {
    name: "Centers for Medicare & Medicaid Services (CMS)",
    description: "AI advisory and technical support for federal healthcare programs.",
    logo: "/images/clients/cms.png",
    caseStudyUrl: null,
  },
  {
    name: "Department of the Treasury",
    description: "$50M IDIQ Contract to provide AI Coding and AI Chat tools across all Treasury bureaus.",
    logo: "/images/clients/treasury-building.jpg",
    caseStudyUrl: "https://www.sokat.com/copy-of-occ-ai-solutions-lab-press-re",
  },
  {
    name: "DoD Chief Digital and AI Office (CDAO)",
    description: "AI Talent 2.0 BOA and $249M BPA for AI Testing & Evaluation.",
    logo: "/images/contracts/cdao.png",
    caseStudyUrl: "https://www.sokat.com/ai-talent-boa",
  },
];

const commercialClients = [
  {
    name: "Sands Capital Management",
    description: "AI-based solution for identifying investment opportunities and risks for a growth-oriented $60 billion asset management company.",
    review: "Jim and team were fantastic to work with on a very difficult R&D project. We would highly recommend them.",
  },
  {
    name: "World Bank Group",
    description: "SoKat President Dr. Jim Liew hosted seminar at The World Bank Group Controllers Knowledge Forum on The Future of FinTech Work.",
    review: null,
  },
];

const partners = [
  {
    name: "Windsurf",
    description: "SoKat has partnered with Windsurf, the groundbreaking AI-powered software development platform, to provide FedRAMP-accredited AI coding tools to federal agencies.",
    link: "https://windsurf.com",
  },
  {
    name: "SparkKat / Google Cloud",
    description: "Through the SparkKat joint venture with Sparksoft, SoKat has partnered with Google Cloud to transform traditional mainframe modernization using Generative AI — delivering 10x faster code modernization at half the cost.",
    link: null,
  },
  {
    name: "ACT-IAC",
    description: "SoKat is an active member of ACT-IAC, the government-industry collaboration forum that brings together federal agencies and private sector to drive innovation in public service.",
    link: "https://www.actiac.org",
  },
];

export default function ClientsAndPartnersPage() {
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
            <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">Trusted By</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-none">
            Clients &amp; Partners<span className="text-[#1B6FE8]">.</span>
          </h1>
          <p className="text-white/50 text-xl max-w-2xl leading-relaxed font-light">
            From the Department of Veterans Affairs to the U.S. Treasury, we are trusted by the federal agencies that matter most — as sole-source partners, not one-time vendors.
          </p>
        </motion.div>
      </div>

      {/* Government Clients */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-[#1B6FE8] block" />
          <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">Federal Clients</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {governmentClients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group border border-white/[0.07] rounded-2xl bg-white/[0.02] hover:border-[#1B6FE8]/25 hover:bg-white/[0.04] transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="h-24 bg-white/[0.03] flex items-center justify-center p-4 border-b border-white/[0.05]">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-h-12 max-w-[80%] object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-white font-semibold text-sm leading-tight mb-2">{client.name}</h3>
                <p className="text-white/40 text-xs leading-relaxed flex-1">{client.description}</p>
                {client.caseStudyUrl && (
                  <a
                    href={client.caseStudyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#1B6FE8] font-mono text-[10px] uppercase tracking-widest mt-4 hover:text-white transition-colors"
                  >
                    Case Study <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonial */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="border border-[#1B6FE8]/20 rounded-3xl p-10 lg:p-16 bg-gradient-to-br from-[#1B6FE8]/5 to-transparent">
          <p className="text-white/30 font-mono text-[10px] uppercase tracking-widest mb-6">Client Testimonial</p>
          <blockquote className="text-xl md:text-2xl text-white/85 leading-relaxed font-light mb-8 italic max-w-4xl">
            &ldquo;They were completely open and receptive to input from the government and government subject matter experts&hellip; Team SoKat was always cordial, cooperative, collaborative, and coherent. Their enthusiasm and positivity are contagious and refreshing. They always come to meetings prepared, polished and professional and strive for perfection in all their work efforts and communications.&rdquo;
          </blockquote>
          <div className="flex items-center gap-4">
            <span className="w-12 h-px bg-white/20 block" />
            <p className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm font-semibold">
              Department of Veterans Affairs
            </p>
          </div>
        </div>
      </div>

      {/* Commercial Clients */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-[#1B6FE8] block" />
          <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">Commercial Clients</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {commercialClients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border border-white/[0.07] rounded-2xl p-8 bg-white/[0.02] hover:border-[#1B6FE8]/25 transition-all duration-300"
            >
              <h3 className="text-white font-bold text-lg mb-3">{client.name}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-4">{client.description}</p>
              {client.review && (
                <blockquote className="text-white/35 text-sm italic border-l-2 border-[#1B6FE8]/30 pl-4">
                  &ldquo;{client.review}&rdquo;
                </blockquote>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Partners */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-[#1B6FE8] block" />
          <span className="font-mono text-xs tracking-widest uppercase text-[#1B6FE8]">Technology Partners</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="border border-white/[0.07] rounded-2xl p-8 bg-white/[0.02] hover:border-[#1B6FE8]/25 transition-all duration-300 flex flex-col"
            >
              <h3 className="text-white font-bold text-base mb-3">{partner.name}</h3>
              <p className="text-white/50 text-sm leading-relaxed flex-1">{partner.description}</p>
              {partner.link && (
                <a
                  href={partner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#1B6FE8] font-mono text-[10px] uppercase tracking-widest mt-5 hover:text-white transition-colors"
                >
                  Visit Site <ExternalLink className="w-2.5 h-2.5" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 md:px-20 max-w-7xl mx-auto pb-32">
        <div className="border border-white/[0.07] rounded-3xl p-12 md:p-20 bg-white/[0.02] text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-5">
            Become a client<span className="text-[#1B6FE8]">.</span>
          </h2>
          <p className="text-white/45 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            We work with federal agencies through 8(a) sole-source, GWACs, and competitive awards. Reach out to start the conversation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#1B6FE8] text-white font-semibold text-sm tracking-widest uppercase rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            Get In Touch
          </Link>
        </div>
      </div>

      <FooterSection />
    </div>
  );
}
