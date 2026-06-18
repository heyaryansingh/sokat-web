import React from 'react';
import Link from 'next/link';
import FooterSection from '@/components/sections/FooterSection';

export default function SSIEPage() {
  return (
    <div className="w-full min-h-screen bg-[#07080D] overflow-x-hidden selection:bg-[#1B6FE8]/30 pt-32">
      <div className="px-6 md:px-20 max-w-[100rem] mx-auto mb-24 relative z-10">
        <div className="md:w-3/4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="flex items-center gap-4 mb-6">
            <span className="h-[2px] w-12 bg-[#1B6FE8]"></span>
            <span className="text-[#1B6FE8] font-mono tracking-widest uppercase text-sm">Product Deep Dive</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-none">
            SoKat Suicide <br />
            <span className="text-[#1B6FE8]">Ideation Engine.</span>
          </h1>
          <p className="text-white/80 text-xl md:text-2xl max-w-3xl leading-relaxed font-light mb-12">
            A specialized machine learning platform developed in partnership with the VA to proactively identify and support at-risk veterans.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-[#1B6FE8] text-white font-bold rounded-full hover:bg-white hover:text-black transition-colors">
              Request Technical Brief
            </Link>
          </div>
        </div>
      </div>
      
      <div className="px-6 md:px-20 max-w-[100rem] mx-auto pb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="p-10 border border-white/10 rounded-3xl bg-white/[0.02]">
            <h3 className="text-2xl font-bold text-white mb-6">The Challenge</h3>
            <p className="text-gray-400 leading-relaxed font-light mb-6">
              Veteran suicide is a national crisis. Identifying at-risk individuals before a crisis occurs requires analyzing vast amounts of unstructured data, including clinical notes, communications, and behavioral patterns.
            </p>
            <h3 className="text-2xl font-bold text-white mb-6 mt-10">Our Solution</h3>
            <p className="text-gray-400 leading-relaxed font-light">
              The SSIE leverages advanced Natural Language Processing (NLP) and deep learning models to continuously monitor and analyze unstructured text data, flagging subtle indicators of distress with high precision.
            </p>
          </div>
          <div className="flex flex-col gap-8">
             <div className="p-8 border-l border-[#1B6FE8]/50">
               <h4 className="text-[#1B6FE8] font-mono text-xs uppercase tracking-widest mb-2">Impact Metric</h4>
               <div className="text-5xl font-black text-white mb-2">85%+</div>
               <p className="text-white/50 text-sm">Accuracy in detecting implicit ideation signals in clinical notes</p>
             </div>
             <div className="p-8 border-l border-white/20">
               <h4 className="text-gray-500 font-mono text-xs uppercase tracking-widest mb-2">Award Winning</h4>
               <div className="text-3xl font-bold text-white mb-2">VA Mission Daybreak</div>
               <p className="text-white/50 text-sm">Recognized for innovation in suicide prevention technology</p>
             </div>
          </div>
        </div>
      </div>
      
      <FooterSection />
    </div>
  );
}
