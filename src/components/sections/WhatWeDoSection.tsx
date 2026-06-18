"use client";

import React from 'react';
import Link from 'next/link';
import { Database, Activity, Target } from 'lucide-react';

export default function WhatWeDoSection() {
  return (
    <section className="w-full py-24 bg-[#07080D] border-t border-white/5 relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 items-center">
        
        <div className="md:w-1/2">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">What We Do</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-8">
            Mission-Critical Intelligence
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-6">
            As the leader of an agency making mission critical decisions, you know that your agency's data is one of your most valuable strategic resources.
          </p>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Our team leverages our intuitive understanding of data, gleaned from decades of building complex AI algorithms on Wall Street, to deliver end-to-end AI software solutions for our clients, from data assessment to model production.
          </p>
          <Link href="/capabilities" className="inline-block px-8 py-4 bg-transparent border border-[#1B6FE8]/30 text-[#1B6FE8] font-bold uppercase tracking-widest text-sm hover:bg-[#1B6FE8] hover:text-black transition-colors rounded-lg shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            Explore Capabilities
          </Link>
        </div>

        <div className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-[#07080D] border border-white/5 p-8 rounded-2xl flex flex-col items-start hover:border-[#1B6FE8]/30 transition-colors">
            <Database className="text-[#1B6FE8] w-10 h-10 mb-4" />
            <h4 className="text-white font-bold text-xl mb-2">Data Assessment</h4>
            <p className="text-gray-500 text-sm">Ingest, cleanse, and structure legacy data ecosystems.</p>
          </div>
          <div className="bg-[#07080D] border border-white/5 p-8 rounded-2xl flex flex-col items-start hover:border-[#1B6FE8]/30 transition-colors sm:translate-y-8">
            <Activity className="text-[#1B6FE8] w-10 h-10 mb-4" />
            <h4 className="text-white font-bold text-xl mb-2">Algorithm Design</h4>
            <p className="text-gray-500 text-sm">Develop custom ML models and NLP pipelines.</p>
          </div>
          <div className="bg-[#07080D] border border-white/5 p-8 rounded-2xl flex flex-col items-start hover:border-emerald-500/30 transition-colors">
            <Target className="text-emerald-400 w-10 h-10 mb-4" />
            <h4 className="text-white font-bold text-xl mb-2">Model Production</h4>
            <p className="text-gray-500 text-sm">Deploy scalable, secure AI solutions into production.</p>
          </div>
          <div className="bg-gradient-to-br from-cyan-900/20 to-purple-900/20 border border-[#1B6FE8]/30 p-8 rounded-2xl flex flex-col items-start justify-center sm:translate-y-8">
            <h4 className="text-white font-bold text-2xl">End-to-End Delivery</h4>
          </div>
        </div>

      </div>
    </section>
  );
}
