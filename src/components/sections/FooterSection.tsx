"use client";

import { motion } from "framer-motion";
import Link from 'next/link';

const MarqueeItem = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center justify-center px-10 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300 cursor-default">
    {children}
  </div>
);

export default function FooterSection() {
  const clients = [
    "Department of Defense",
    "Department of Veterans Affairs",
    "Internal Revenue Service",
    "General Services Administration",
    "Department of the Treasury",
    "Johns Hopkins University",
    "Office of the Comptroller of the Currency",
    "Centers for Medicare & Medicaid Services"
  ];

  return (
    <footer className="w-full bg-[#07080D] pt-32 pb-10 border-t border-white/5 relative overflow-hidden">
      
      {/* Infinite Marquee */}
      <div className="w-full flex overflow-hidden mb-32 relative before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-32 before:bg-gradient-to-r before:from-[#020202] before:to-transparent after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-32 after:bg-gradient-to-l after:from-[#020202] after:to-transparent">
        <motion.div 
          className="flex whitespace-nowrap items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 40 }}
        >
          {/* Double the array for seamless looping */}
          {[...clients, ...clients].map((client, idx) => (
            <MarqueeItem key={idx}>
              <span className="text-3xl font-bold font-sans tracking-tight text-white/40">{client}</span>
            </MarqueeItem>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-10 md:px-20 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">SoKat</h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              Turn AI Requirements into Mission-Ready Systems. Ethical AI & Data Science Solutions for the Public Good.
            </p>
            <div className="text-sm text-gray-500">
              <p>Headquarters: Howard County, Maryland</p>
              <p className="mt-1">SoKat AI Consulting: <a href="https://www.sokatai.com" target="_blank" rel="noreferrer" className="text-[#1B6FE8] hover:underline">www.sokatai.com</a></p>
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-10">
            <div>
              <h4 className="text-white font-semibold mb-4">Explore</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/" className="hover:text-[#1B6FE8] transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-[#1B6FE8] transition-colors">About</Link></li>
                <li><Link href="/capabilities" className="hover:text-[#1B6FE8] transition-colors">Capabilities</Link></li>
                <li><Link href="/projects" className="hover:text-[#1B6FE8] transition-colors">Projects & Grants</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/team" className="hover:text-[#1B6FE8] transition-colors">Our Team</Link></li>
                <li><Link href="/awards" className="hover:text-[#1B6FE8] transition-colors">Awards</Link></li>
                <li><Link href="/research" className="hover:text-[#1B6FE8] transition-colors">White Papers</Link></li>
                <li><Link href="/jobs" className="hover:text-[#1B6FE8] transition-colors">Join Our Team</Link></li>
                <li><Link href="/contact" className="hover:text-[#1B6FE8] transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contracting</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link href="/contract-vehicles" className="hover:text-[#1B6FE8] transition-colors">Contract Vehicles</Link></li>
                <li><Link href="/clients" className="hover:text-[#1B6FE8] transition-colors">Clients & Partners</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Social</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="https://www.linkedin.com/company/sokat-com/mycompany/?viewAsMember=true" target="_blank" rel="noreferrer" className="hover:text-[#1B6FE8] transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-10 md:px-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-gray-500 text-sm">
          © 2025 SOKAT CONSULTING, LLC. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-4 text-xs text-gray-500 font-mono">
          <span className="px-2 py-1 rounded bg-white/5">CAGE: 81LQ5</span>
          <span className="px-2 py-1 rounded bg-white/5">UEI: EWKEP4KZVKM8</span>
          <span className="px-2 py-1 rounded bg-white/5">SBA 8(a) | WOSB | EDWOSB</span>
        </div>
      </div>
    </footer>
  );
}
