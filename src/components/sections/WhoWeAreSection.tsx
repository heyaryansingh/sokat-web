"use client";

import React from 'react';

export default function WhoWeAreSection() {
  return (
    <section className="w-full py-24 bg-[#07080D] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <div className="relative z-10 order-2 md:order-1">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-emerald-400"></span>
            <span className="text-emerald-400 font-mono tracking-widest uppercase text-sm">Who We Are</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-8">
            Pioneering AI Solutions
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Our team of Johns Hopkins University faculty, graduate students and industry experts develop and deploy pioneering AI solutions that: Earn the trust of federal agencies and industry leaders, Receive prestigious awards for groundbreaking innovation, and Consistently deliver unparalleled customer satisfaction.
          </p>
          <a href="/pdfs/SoKat_Capability_Statement.pdf" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold uppercase tracking-widest text-sm hover:bg-emerald-500 hover:text-black transition-colors rounded-lg shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            Capability Statement
          </a>
        </div>

        {/* Visual Element */}
        <div className="relative h-[400px] order-1 md:order-2">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/30 to-transparent rounded-3xl border border-emerald-500/10 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('/images/team-mural.jpg')] bg-cover bg-center opacity-40 mix-blend-screen filter contrast-125" />
            <div className="relative z-10 w-32 h-32 rounded-full border-4 border-emerald-400/50 flex items-center justify-center backdrop-blur-sm bg-black/20">
              <span className="text-emerald-400 font-bold text-xl tracking-wider">SoKat.</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
