import React from 'react';
import Link from 'next/link';
import FooterSection from '@/components/sections/FooterSection';
import { ArrowRight } from 'lucide-react';

export default function NewsPage() {
  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-hidden selection:bg-[#1B6FE8]/30 pt-32">
      <div className="px-6 md:px-20 max-w-[100rem] mx-auto mb-24 relative z-10">
        <div className="md:w-3/4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Firm Updates</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-none">
            Latest <span className="text-[#1B6FE8]">News.</span>
          </h1>
          <p className="text-white/80 text-xl md:text-2xl max-w-3xl leading-relaxed font-light mb-6">
            Announcements, contract awards, research publications, and insights from the SoKat team.
          </p>
        </div>
      </div>

      <div className="px-6 md:px-20 max-w-[100rem] mx-auto pb-40 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <Link href="/news/windsurf-partnership" className="group relative bg-[#0A0A0A] border border-white/10 rounded-3xl p-10 hover:border-[#1B6FE8]/50 hover:bg-white/[0.02] transition-all duration-500 flex flex-col h-full overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-[#1B6FE8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <span className="text-[#1B6FE8] font-mono text-xs uppercase tracking-widest mb-6 block relative z-10">Partnership Announcement</span>
            <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-white transition-colors leading-snug relative z-10">Now Available for Federal Agencies: Windsurf's FedRAMP-Accredited AI Coding Plugin</h3>
            <p className="text-gray-400 leading-relaxed mb-10 flex-1 relative z-10 font-light">Accelerate your Federal agency's software development and AI adoption securely and confidently through our new strategic partnership with Windsurf.</p>
            <div className="flex items-center text-[#1B6FE8] font-mono text-sm tracking-widest uppercase mt-auto relative z-10 group-hover:gap-4 transition-all duration-300">
              Read More <ArrowRight size={16} className="ml-2" />
            </div>
          </Link>

          <Link href="/research/mcintyre-liew-model-ai-impact" className="group relative bg-gradient-to-br from-[#1B6FE8]/10 to-[#0A0A0A] border border-[#1B6FE8]/30 rounded-3xl p-10 hover:border-[#1B6FE8]/60 transition-all duration-500 flex flex-col h-full overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 bg-[#1B6FE8] text-black font-bold text-[10px] uppercase tracking-widest px-4 py-1 rounded-bl-xl shadow-lg relative z-10 w-max">
              Featured Research
            </div>
            <span className="text-[#1B6FE8] font-mono text-xs uppercase tracking-widest mb-6 block mt-4 relative z-10">Research Publication</span>
            <h3 className="text-2xl font-bold text-white mb-6 transition-colors leading-snug relative z-10">McIntyre and Liew Model: Equipping Federal Agencies to Measure AI Impact</h3>
            <p className="text-gray-300 leading-relaxed mb-10 flex-1 relative z-10 font-light">SoKat's President, Dr. Jim Liew, and Deputy CIO of OCC, release a groundbreaking research paper introducing an AI-assisted, cost-benefit, Return-On-Investment model for U.S. Federal AI use cases.</p>
            <div className="flex items-center text-white font-mono text-sm tracking-widest uppercase mt-auto relative z-10 group-hover:text-[#1B6FE8] group-hover:gap-4 transition-all duration-300">
              Read Paper <ArrowRight size={16} className="ml-2" />
            </div>
          </Link>

          <Link href="/clients-and-partners" className="group relative bg-[#0A0A0A] border border-white/10 rounded-3xl p-10 hover:border-[#1B6FE8]/50 hover:bg-white/[0.02] transition-all duration-500 flex flex-col h-full overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-[#1B6FE8]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <span className="text-[#1B6FE8] font-mono text-xs uppercase tracking-widest mb-6 block relative z-10">Partnership Announcement</span>
            <h3 className="text-2xl font-bold text-white mb-6 group-hover:text-white transition-colors leading-snug relative z-10">SoKat + SparkKat: Partnering with Google Cloud to Transform Mainframe Modernization</h3>
            <p className="text-gray-400 leading-relaxed mb-10 flex-1 relative z-10 font-light">Through the SparkKat joint venture with Sparksoft, SoKat has partnered with Google Cloud to use Generative AI (Gemini) to accelerate code modernization 10× faster at half the cost.</p>
            <div className="flex items-center text-[#1B6FE8] font-mono text-sm tracking-widest uppercase mt-auto relative z-10 group-hover:gap-4 transition-all duration-300">
              Read Announcement <ArrowRight size={16} className="ml-2" />
            </div>
          </Link>

        </div>
      </div>

      <FooterSection />
    </div>
  );
}
