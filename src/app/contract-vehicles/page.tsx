'use client';

import { motion } from 'framer-motion';
import FooterSection from '@/components/sections/FooterSection';
import Image from 'next/image';

const contractVehicles = [
  {
    name: "GSA MAS Schedule",
    contractNumber: "47QTCA21D005M",
    sins: [
      "54151S – IT Professional Services",
      "561422 – Automated Contact Center Solutions",
      "518210C – Cloud and Cloud-related IT Professional Services",
    ],
    link: "https://www.gsaadvantage.gov/",
    logo: "/images/clients/gsa.png",
  },
  {
    name: "DoD CDAO BPA for AI Testing & Evaluation",
    contractNumber: "W52P1J-22-A-0076",
    value: "$249M Blanket Purchase Agreement",
    description: "Awarded a $249M BPA for CDAO AI Testing & Evaluation. Accelerates delivery of AI capabilities for the Department of Defense.",
    link: "https://www.tradewindai.com/t-e",
    logo: "/images/seals/CDAO_edited.avif",
  },
  {
    name: "GSA 8(a) STARS III GWAC",
    contractNumber: "47QTCB22D0308",
    description: "Best-In-Class small business set-aside, multiple-award IDIQ contract for innovative IT services across the federal government.",
    link: "https://www.gsa.gov/technology/it-contract-vehicles-and-purchasing-programs/governmentwide-acquisition-contracts/8a-stars-iii",
    logo: "/images/seals/stars_III_final-1-1.avif",
  },
  {
    name: "DoD CDAO BOA for AI Talent 2.0",
    contractNumber: "W519TC-25-G-0050",
    description: "Basic Ordering Agreement for elite AI talent — engineers, researchers, and advisors — to support the DoD's Chief Digital and AI Office.",
    link: "https://media.defense.gov/2024/Oct/24/2003570983/-1/-1/0/2023-12-AI-TALENT-ONE-PAGER.PDF",
    logo: "/images/seals/CDAO_edited.avif",
  },
];

const naicsCodes = [
  { code: "541511", desc: "Custom Computer Programming" },
  { code: "541512", desc: "Computer System Design" },
  { code: "541513", desc: "Computer Facilities Management" },
  { code: "541519", desc: "Other Computer Related" },
  { code: "541330", desc: "Engineering" },
  { code: "518210", desc: "Data Processing" },
  { code: "541618", desc: "Management Consulting" },
  { code: "541690", desc: "Other Science and Technical" },
  { code: "541715", desc: "Research and Development in Science" },
  { code: "511210", desc: "Software Publishers" },
];

export default function ContractVehiclesPage() {
  return (
    <div className="w-full min-h-screen bg-[#07080D] pt-32 selection:bg-[#1B6FE8]/30 overflow-x-hidden relative">
      <div className="px-6 md:px-20 max-w-7xl mx-auto mb-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Contract Vehicles</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter mb-8 leading-none">
            Easy Access to <br />
            <span className="text-[#1B6FE8]">Federal IT Services.</span>
          </h1>
          <p className="text-white/80 text-xl max-w-3xl leading-relaxed font-light mb-16">
            SoKat provides easy access to a wide range of emerging technology services and products to the federal government through the following vehicles:
          </p>
        </motion.div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          {contractVehicles.map((vehicle, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white/[0.02] border border-white/10 rounded-2xl p-8 hover:border-[#1B6FE8]/40 transition-colors duration-300 flex flex-col h-full"
            >
              <div className="relative h-16 mb-6">
                <Image src={vehicle.logo} alt={vehicle.name} fill className="object-contain object-left mix-blend-screen opacity-70" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">{vehicle.name}</h3>
              <p className="text-[#1B6FE8] font-mono text-sm tracking-widest uppercase mb-4">{vehicle.contractNumber}</p>
              
              {vehicle.value && <p className="text-white/80 mb-2 font-medium">{vehicle.value}</p>}
              {vehicle.description && <p className="text-white/60 text-sm leading-relaxed mb-6">{vehicle.description}</p>}
              
              {vehicle.sins && (
                <div className="mb-6">
                  <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-2">SINs:</p>
                  <ul className="space-y-1">
                    {vehicle.sins.map((sin, i) => (
                      <li key={i} className="text-white/70 text-sm">{sin}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="mt-auto pt-6 border-t border-white/5">
                <a href={vehicle.link} target="_blank" rel="noopener noreferrer" className="text-[#1B6FE8] text-sm font-mono tracking-widest uppercase hover:text-white transition-colors">
                  More Information →
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two Column Layout for NAICS and Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32">
          
          {/* NAICS Codes */}
          <div className="lg:col-span-8">
            <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">NAICS Codes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {naicsCodes.map((naics, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-lg bg-white/[0.01] hover:bg-white/[0.03] transition-colors border border-transparent hover:border-white/5">
                  <span className="text-[#1B6FE8] font-mono shrink-0">{naics.code}</span>
                  <span className="text-white/70 text-sm">{naics.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-4">
            <div className="bg-[#1B6FE8]/10 border border-[#1B6FE8]/30 rounded-2xl p-8 sticky top-32">
              <h3 className="text-xl font-bold text-white mb-6">Contracting Details</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-[#1B6FE8] text-xs font-mono uppercase tracking-widest mb-1">Contractor Program Manager</p>
                  <p className="text-white font-medium">Susan An</p>
                </div>
                <div>
                  <p className="text-[#1B6FE8] text-xs font-mono uppercase tracking-widest mb-1">Phone</p>
                  <p className="text-white/80">(917) 288-7250</p>
                </div>
                <div>
                  <p className="text-[#1B6FE8] text-xs font-mono uppercase tracking-widest mb-1">Email</p>
                  <a href="mailto:susan@sokat.com" className="text-white hover:text-[#1B6FE8] transition-colors">susan@sokat.com</a>
                </div>
                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div>
                    <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">UEI</p>
                    <p className="text-white font-mono">EWKEP4KZVKM8</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">CAGE</p>
                    <p className="text-white font-mono">81LQ5</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">Certifications</p>
                    <p className="text-white text-sm">SBA 8(a) | WOSB | EDWOSB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      <FooterSection />
    </div>
  );
}
