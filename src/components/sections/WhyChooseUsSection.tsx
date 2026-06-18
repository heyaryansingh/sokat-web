"use client";

import React from 'react';
import Link from 'next/link';

export default function WhyChooseUsSection() {
  return (
    <section className="w-full py-24 bg-[#07080D] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-900/10 via-[#050505] to-[#050505] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">Why Choose SoKat?</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-cyan-400 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Card 1 */}
          <div className="bg-[#07080D] border border-white/5 p-10 rounded-3xl hover:border-[#1B6FE8]/30 transition-colors flex flex-col h-full group">
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#1B6FE8] transition-colors">Academic Rigor</h3>
            <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
              Led by Johns Hopkins faculty, our team leverages world-class research to deliver the most cutting-edge solutions.
            </p>
            <Link href="/team" className="text-[#1B6FE8] font-mono text-sm uppercase tracking-widest hover:text-white transition-colors inline-flex items-center gap-2">
              Meet our Team <span className="text-lg">→</span>
            </Link>
          </div>

          {/* Card 2 */}
          <div className="bg-[#07080D] border border-white/5 p-10 rounded-3xl hover:border-[#1B6FE8]/30 transition-colors flex flex-col h-full group">
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#1B6FE8] transition-colors">Award-Winning Expertise</h3>
            <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
              SoKat's successful track record in winning AI competitions and delivering AI solutions for federal government is unparalleled.
            </p>
            <Link href="/awards" className="text-[#1B6FE8] font-mono text-sm uppercase tracking-widest hover:text-white transition-colors inline-flex items-center gap-2">
              Awards <span className="text-lg">→</span>
            </Link>
          </div>

          {/* Card 3 */}
          <div className="bg-[#07080D] border border-white/5 p-10 rounded-3xl hover:border-[#1B6FE8]/30 transition-colors flex flex-col h-full group">
            <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-[#1B6FE8] transition-colors">AI Talent</h3>
            <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
              Our pipeline of talent from Academia + Ability to identify, train and mentor exceptional AI talent = the engine behind SoKat's success.
            </p>
            <Link href="/team" className="text-[#1B6FE8] font-mono text-sm uppercase tracking-widest hover:text-white transition-colors inline-flex items-center gap-2">
              Meet our Team <span className="text-lg">→</span>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
